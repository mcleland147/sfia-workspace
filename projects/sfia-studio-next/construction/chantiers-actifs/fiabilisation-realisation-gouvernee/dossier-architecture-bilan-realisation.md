# SFIA Studio Next — Dossier d’architecture fonctionnelle et technique du bilan de réalisation

| Champ | Valeur |
| --- | --- |
| Version | v0.12 — dossier de conception consolidé, 13/12/2026 |
| Statut | DOCUMENTED — CANDIDATE / EN CONCEPTION ; non VALIDATED SPEC, non implémenté, non ADOPTED |
| Rattachement | R5 / ML5 / N07 — qualification des résultats et preuves ; continuité N08 |
| Autorité | Morris arbitre ; ChatGPT conçoit et revoit ; Cursor construit sous contrat SFIA v2.6 après GO distinct |
| Référence Git inspectée | `mcleland147/sfia-workspace`, `main@3532536d2a224611e99ea77f83d17d3880c1f7ca` |
| État de la trajectoire | N05 et N06 ACCEPTED WITH RESERVES, intégrés ; N07 READY FOR SCOPING / NOT OPENED ; N08 NOT RUN ; ML5 OPEN ; R6 NOT STARTED |
| Périmètre du document | Conception évolutive : fondements, contrat fonctionnel du bilan, restitution au Pilote, architecture technique, qualification |

Ce dossier rassemble la réflexion dans une source de travail unique. Il distingue les principes confirmés en conversation par Morris des propositions à instruire et des constats as-built. Il n'amende pas la baseline canonique, ne supersède aucune décision Git par sa seule rédaction et ne constitue ni un ADR validé ni un contrat d'exécution. La validation du dossier complet interviendra après maturation. Les sections incomplètes seront enrichies dans le même document, sans micro-cycle documentaire dédié à chaque étape.

## 1. Finalité, périmètre et trajectoire

**Résultat utilisateur :** à la suite d'une réalisation Cursor, le Pilote peut demander à Nora, dans le parcours conversationnel normal, d'examiner les résultats au regard du contrat effectivement autorisé et du contexte pertinent du projet. Nora mène son investigation, confronte les sources, produit une qualification argumentée et permet à Studio de rendre le bilan durablement consultable. Le Pilote conserve l'autorité de réception.

La continuité N05 → N06 → N07 → N08 est déterminante : préparation et autorisation d'un contrat ; exécution et collecte des restitutions ; qualification cognitive et bilan ; exploitation du bilan pour la suite. N07 ne reconstruit pas les capacités reçues dans N05–N06 et ne préempte pas la construction N08.

**IN candidat :** déclenchement du bilan, accès autonome aux sources autorisées, investigation et ressources proportionnées, remise en cohérence des responsabilités D3/D8, persistance et restitution du bilan, évolution ciblée des surfaces existantes, preuves et synchronisation documentaire.

**OUT :** nouveau contrat d'exécution par défaut, relance Cursor automatique, second moteur cognitif ou de qualification métier, refonte UX générale, reconstruction systématique D8, refonte FinOps/observabilité transverse, hausse arbitraire des budgets, migration ou pivot de stockage non arbitrés, réécriture des bilans historiques, acceptation ou promotion automatique. Les droits, restrictions, règles d'autorité et protections techniques restent applicables.

## 2. Partie fonctionnelle — fondements du fonctionnement

### 2.1. Principes confirmés en conversation par Morris le 13/12/2026

Ces orientations sont confirmées pour la poursuite de la conception ; leur formalisation technique et la validation finale du dossier restent ouvertes.

| Principe | Orientation |
| --- | --- |
| Déclenchement | Demande explicite du Pilote ; la fin d'une réalisation n'entraîne pas automatiquement une analyse Nora. |
| Chat First | Le travail cognitif se déroule dans la conversation habituelle du projet, et non dans un parcours D8 autonome. |
| Autonomie | Après la demande, Nora choisit les sources, moyens et approfondissements pertinents, sans sollicitations humaines artificielles. |
| Continuité projet | Nora peut mobiliser tous les objets et sources utiles qu'elle est autorisée à consulter ; la pertinence relève de Nora, l'accès effectif de Studio. |
| Ressources | Conserver 300 000 caractères comme enveloppe initiale opérationnelle ; ne pas en faire une impasse définitive ni relever arbitrairement ce plafond. Prévoir une continuation cognitive adaptative et bornée lorsque nécessaire. |
| Frontière de responsabilité | Cursor restitue et donne son appréciation ; Nora analyse et recommande ; Studio facilite, contrôle objectivement, persiste et présente ; seul le Pilote valide ou arbitre. |
| Sécurité proportionnée | Justifier chaque contrôle par un risque réel, rechercher la solution la plus simple, examiner les compensations et soumettre le risque résiduel à Morris ; ne pas maximiser la sécurité technique indépendamment du besoin. |
| Liberté de pilotage | Aucun gate, confirmation, réception ou action suivante imposés par la production d'un bilan. Le Pilote poursuit librement la conversation, y compris sur un autre sujet. |
| Capitalisation | Faire évoluer D8 et les mécanismes cognitifs existants selon leur responsabilité, sans les reconstruire par principe. |
| Ordre de conception | Fondements d'abord, contrat fonctionnel du bilan ensuite, restitution au Pilote enfin ; architecture technique approfondie en cohérence avec ces trois parties. |

### 2.2. Chaîne fonctionnelle cible

```mermaid
flowchart TD
  A[Contrat exact autorisé] --> B[Réalisation Cursor]
  B --> C[Collecte factuelle automatique par Studio]
  C --> D[Suivi de la réalisation]
  D -->|Demande explicite du Pilote| E[Conversation Nora]
  F[Demande dans le chat] --> E
  E --> G[Investigation autonome et contextualisée]
  H[Sources du projet et externes autorisées] --> G
  G --> I[Qualification cognitive par Nora]
  I --> J[Persistance et projection Studio]
  J --> K[Annonce et synthèse courte dans Travail]
  J --> L[Bilan consultable dans Résultats et preuves]
  K -. accès .-> L
  K -. discussion libre .-> M[Pilote décide de la suite ou change de sujet]
  L -. consultation facultative .-> M
```

La collecte technique reste automatique, indépendamment de la demande d'analyse. Le rapport original Cursor et le Review Handoff sont attendus ; les productions Git métier sont conditionnelles à la mission. Le contrat exact, sa version, ses restrictions et le contexte pertinent ne sont pas assimilés aux trois restitutions : ils constituent des sources de l'investigation. Disponibilité d'une pièce, conformité de la réalisation et acceptation humaine demeurent distinctes. Une restitution inaccessible ou absente est une limite factuelle, pas une preuve d'échec ou de succès à elle seule.

### 2.3. Déclenchement et navigation

- Depuis le suivi de la tentative terminée, le Pilote demande le bilan à Nora. Proposition de libellé : « Demander le bilan à Nora ».
- Ce geste ouvre l'espace Travail et transmet explicitement une demande conversationnelle déterministe associée à la réalisation sélectionnée. L'identité de la tentative et du contrat est liée de façon structurée et résolue côté propriétaire ; Nora n'a pas à inférer l'identifiant depuis le texte.
- Une demande naturelle dans Travail mobilise la même capacité. Nora peut identifier le référent pertinent ; en cas d'ambiguïté réelle sur la réalisation à qualifier, elle clarifie seulement si nécessaire.
- Le suivi de la tentative et Résultats & preuves observent l'état du même travail cognitif ; ils ne déclenchent pas une deuxième investigation. La navigation interne ne doit pas annuler le travail ; le retour dans Travail permet de retrouver son état réel. Ce comportement reste à prouver.
- Lorsque le bilan est effectivement enregistré, le Pilote peut le consulter. La substitution de l'action principale au même emplacement est une proposition UX, non un arbitrage visuel définitif. Un échec de persistance ou une interruption ne doit pas afficher un bilan inexistant.

L'ouverture d'un dossier ou la consultation des résultats reste une lecture seule. La demande initiale n'est pas une acceptation, une nouvelle autorisation Cursor ou une autorisation d'écriture Git métier.

### 2.4. Autonomie de consultation et continuité

Nora dispose du périmètre de consultation utile au projet : contrats exacts et antérieurs, tentatives et restitutions, productions détenues, bilans précédents, documents internes, sujets, acquis, points ouverts, historique des échanges, décisions, trajectoire, sources Git et sources externes admises. La sélection des éléments et la profondeur de lecture sont déterminées par Nora selon la demande, pas par une matrice de pertinence applicative ou un ordre de lecture imposé.

La réalisation à qualifier et les sources complémentaires constituent deux portées différentes. La sélection explicite d'une tentative ne doit pas empêcher la consultation autonome des autres tentatives pertinentes. Les restrictions d'accès réelles (identité, projet, droits Git, restrictions humaines, provenance et confidentialité) restent opposables. Une impossibilité d'accès n'est pas contournée par une autre voie ; Nora explicite la conséquence pour l'analyse.

La disponibilité technique de chaque capacité et son exposition dans le parcours conversationnel doivent être établies. La présence d'un outil dans le code ne constitue pas une preuve de mobilisation autonome, ni d'accès exhaustif à toutes les données du projet.

### 2.5. Continuation cognitive adaptative et bornée

**Orientation Morris confirmée :** l'enveloppe initiale de 300 000 caractères est une protection utile et n'est pas un objectif de consommation. Le dépassement occasionnel doit être gérable lorsque la poursuite est réellement nécessaire. Il ne faut ni supprimer les limites ni relever mécaniquement le plafond à 600 000, un million ou davantage. Nora ne doit pas être contrainte de restituer un travail partiel et solliciter le Pilote à chaque épuisement d'une enveloppe locale alors que des moyens autorisés restent mobilisables.

Cible fonctionnelle : Nora apprécie la suffisance de ses acquis, adapte sa stratégie, exploite les mécanismes de lecture progressive, de délégation ou de continuation pertinents et poursuit son investigation dans les limites globales effectivement admises. Studio applique les protections objectives sans décider de la suffisance métier. Les limites de caractères, les tours SDK, le contexte, les appels d'outils, le temps et la consommation de tokens ne sont pas interchangeables.

**Invariants à préserver :** enveloppe cumulative et attribution parent/enfants sans remise à zéro artificielle ; droits et restrictions inchangés ; réserve de restitution ; aucune boucle automatique sans progression ; aucune lecture répétitive pour consommer un budget ; conservation des sources, versions, acquis et limites ; interruption/STOP réelle respectée. Les critères techniques de progression, de reprise et d'admission sont à concevoir et à prouver, sans second jugement métier. Si une limite globale réelle ou une impossibilité d'accès persiste après les alternatives légitimes, Nora restitue honnêtement ce qui reste non démontré et l'impact ; aucune conformité fictive ni garantie d'achèvement absolu.

Le besoin de continuation au-delà de l'enveloppe locale est confirmé. Morris accepte les hypothèses et pistes de solution du §5.2 pour poursuivre la conception le 13/12/2026 : prolongation bornée dans le Runner en priorité, reprise ciblée du même travail en repli si faisable. Cela ne vaut ni faisabilité démontrée, ni validation d'un mécanisme détaillé, ni hausse de plafond global, ni modification de politique ou autorisation de dépense supplémentaire.

## 3. Partie fonctionnelle — contrat du bilan (proposition à discuter)

### 3.1. Finalité et principe de simplicité

**Orientation Morris confirmée en conversation le 13/12/2026 :** reproduire le fonctionnement naturel Pilote ↔ ChatGPT ↔ Cursor qui satisfait aujourd'hui le besoin, en automatisant et industrialisant principalement le transport des informations et leur conservation/présentation dans Studio. Ne pas transférer artificiellement à Studio les responsabilités cognitives de Nora ni les décisions que le Pilote peut prendre lui-même. Éviter les moteurs concurrents, gates, formalismes et opérations sans valeur utilisateur. Cursor reste l'exécutant technique de la chaîne. Les contrôles objectifs de sécurité, droits, identité, intégrité, autorité et concurrence restent applicables.

**Définition candidate :** le bilan est le résultat durable de l'analyse menée par Nora sur une réalisation Cursor, au regard du contrat d'exécution exact autorisé, des résultats obtenus et du contexte pertinent du projet. Il permet au Pilote de comprendre le travail effectué, d'en apprécier la conformité et de décider de la suite. Il ne se confond ni avec le rapport original Cursor ni avec une reformulation du Review Handoff ; il n'est pas un certificat ni une décision humaine.

Trois responsabilités produit : Nora comprend, investigue, confronte, qualifie et recommande ; Studio collecte, applique les protections nécessaires, rend accessible, persiste et présente ; le Pilote oriente, challenge, arbitre et décide. Une divergence entre Nora et le Pilote se traite dans la conversation et par la décision humaine applicable, pas par un évaluateur métier supplémentaire.

**Précisions Morris du 13/12/2026 — principes confirmés pour N07 :**

- **Sécurité technique proportionnée au risque.** Avant d'ajouter ou de complexifier un contrôle, identifier le risque concret, son impact, sa probabilité, la nécessité du contrôle et les alternatives plus simples (y compris compensation humaine lorsque réellement efficace). Si une protection non indispensable entraîne une complexité disproportionnée, proposer une alternative ou une acceptation explicite du risque par Morris. Ne pas confondre sécurité et multiplication des règles techniques. Les droits effectifs, l'isolation, la confidentialité, l'intégrité des informations, les restrictions humaines et autorisations d'effets applicables demeurent opposables ; pas de contournement ni de retrait implicite de garanties validées. Toute évolution structurante de ces protections exige un arbitrage distinct. Ce principe ne valide pas une nouvelle doctrine de sécurité globale.
- **Deux appréciations, une validation.** Cursor restitue les travaux et peut formuler sa propre appréciation de leur achèvement et de leur qualité ; Nora confronte ce retour aux attentes et aux preuves, puis donne son appréciation et sa recommandation. Seul le Pilote peut valider, accepter des réserves, refuser ou choisir une autre suite. Son acceptation ne change pas la vérité factuelle des preuves ou des restrictions applicables. Ces niveaux décrivent des responsabilités et non des étapes de validation, des champs obligatoires, un registre hiérarchique ou un nouvel automate.
- **Aucune gouvernance supplémentaire par le bilan.** Aucun statut de réception à renseigner, bouton d'approbation, confirmation systématique, obligation de traiter la recommandation ou blocage de la conversation n'est introduit par N07. Le Pilote peut discuter, prendre une décision applicable, ne pas donner suite ou changer complètement de sujet. Les actes et protections existants ne sont mobilisés que si la suite réellement demandée les requiert ; la recommandation de Nora n'a aucune autorité d'exécution.

### 3.2. Sources et valeur ajoutée du bilan

| Information | Apport | Responsable |
| --- | --- | --- |
| Contrat exact autorisé | Attendu, objectifs, critères, périmètre, restrictions | D7/D6 ; Studio donne accès à la bonne version |
| Rapport original Cursor | Résultat et retour d'exécution, potentiellement contenu analytique complet | Cursor ; original conservé et consultable |
| Review Handoff | Restitution pour la revue : travaux, références, vérifications, écarts et limites déclarés | Cursor ; original conservé avec provenance |
| Productions Git, si applicables | Livrables réels, contenu et version inspectables ; observations Git | D9/Studio ; Nora examine leur pertinence et leur qualité |
| Autres informations du projet ou externes autorisées | Décisions, connaissances, antécédents, contexte et vérifications complémentaires | Propriétaires des sources ; Nora choisit les lectures utiles |
| Analyse Nora | Confrontation attendu/réel, appréciation argumentée, conséquences et suite | Nora ; Studio enregistre et présente |

Le résultat technique, les restitutions originales et les observations objectives restent disponibles sans duplication intégrale dans le bilan. Un lien/version vérifiée vers un artefact est préférable à sa recopie intégrale quand celle-ci n'apporte rien. Une source listée n'est pas une source lue ; une déclaration n'est pas une preuve indépendante. Nora peut vérifier directement via les lecteurs existants, sans ouvrir de nouvelle exécution. Une vérification nécessitant un effet externe ou une nouvelle tentative reste soumise au mandat applicable.

### 3.3. Deux réalisations Procura comme points d'appui

Lecture Git directe des commits et des deux handoffs historiques le 13/12/2026, dépôt `mcleland147/chantiers360` :

- Analyse S4 : [Review Handoff @ af5c4879](https://github.com/mcleland147/chantiers360/blob/af5c4879e98fe4cc10f6536c56a1da9e3e6094e9/procura/approval-eligibility/REVIEW-HANDOFF.md), blob `b459a1750f5709f41954ce153cf7f5b3a7626746`. Le handoff déclare une analyse statique des refus, distingue REFUSE d'éligibilité et décision workflow, liste les sources, les tests relus mais non exécutés et les limites. Le commit contient le handoff et un manifeste historique, sans production métier. Le manifeste ne devient pas une obligation N07.
- Production S5 : [Review Handoff @ 900750a8](https://github.com/mcleland147/chantiers360/blob/900750a8175a703578b1013754236b80039f26ac/procura/approval-eligibility/REVIEW-HANDOFF.md), blob `f7c876b0e9047808d48878ac844d41d8b1f6713a` ; [document produit](https://github.com/mcleland147/chantiers360/blob/900750a8175a703578b1013754236b80039f26ac/procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md), blob `575e44e885f2047dd0c012913cf5757ffc1a1152`. Le commit contient le document de conception et le handoff. La production réutilise explicitement l'analyse S4, distingue le fonctionnement existant du design proposé et laisse les arbitrages métier ouverts. Le handoff déclare qu'aucun test/build n'a été exécuté et qu'aucun code applicatif n'a été modifié.

Les deux handoffs sont consultables à leur SHA exact, même si leurs chemins sont identiques. Les rapports originaux SDK, contrats exacts autorisés, traces locales et état runtime ne sont pas directement accessibles à ChatGPT dans cette lecture ; aucune qualification de conformité ni réception métier de S4/S5 n'est prononcée. Ces exemples servent à concevoir le bilan, pas à inventer le verdict d'une réalisation. Ils illustrent que l'absence de production métier ou de tests exécutés peut être parfaitement adaptée à une mission, et que la consultation d'un résultat antérieur peut être déterminante.

### 3.4. Proposition de contrat d'information minimal

Le Pilote doit retrouver les réponses aux questions suivantes, à la profondeur utile :

| Question fonctionnelle | Information utile |
| --- | --- |
| Qu'avions-nous demandé et qu'a-t-on obtenu ? | Objectif et périmètre, travaux réellement réalisés ou déclarés, résultats et livrables pertinents |
| Le résultat répond-il à notre attente ? | Analyse argumentée de Nora, comparaison au contrat et au contexte, conclusion proportionnée |
| Sur quoi repose cette appréciation ? | Vérifications utiles, références des pièces et sources, distinction entre déclaré, observé, corroboré et non démontré |
| Qu'est-ce qui reste à traiter ? | Écarts, risques, limites, réserves et points ouverts pertinents ; conséquences sur le projet |
| Quelle suite Nora recommande-t-elle ? | Recommandation contextualisée ; éventuels arbitrages humains, corrections ou investigations, sans effet automatique |

Cette proposition regroupe sémantiquement les neuf rubriques de la spécification D8 §8.2 (résumé, prévu, réalisé, évaluation, écarts, impact, verdict, recommandation, preuves). Elle ne les supprime pas de la baseline : les informations pertinentes doivent rester accessibles. Leur organisation en champs, rubriques ou vues n'est pas arrêtée. Aucune grille de notation, taille minimale, checklist rigide, liste de titres Markdown obligatoires, nouveau score ou verdict déterministe n'est proposé. Nora adapte sa restitution au travail ; Studio ne juge pas la pertinence métier de la forme ou des conclusions. Les éléments non applicables et les limites déterminantes ne sont pas masqués.

### 3.5. Un seul bilan durable, une restitution conversationnelle courte

**Orientation confirmée par Morris le 13/12/2026 :** le bilan complet est un objet durable, consultable dans l'interface dédiée Résultats & preuves. Travail est le lieu de l'investigation et de la discussion, non une seconde présentation intégrale par défaut.

- Nora conduit un seul travail cognitif et fournit les éléments nécessaires à la matérialisation du bilan par Studio. Les faits déjà détenus par leurs propriétaires restent référencés (contrat, tentative, rapport, handoff, Git). La structuration conserve leur origine et le sens de l'analyse Nora, sans réinterprétation automatique.
- Après enregistrement effectif, Nora annonce la disponibilité du bilan dans la conversation, donne une synthèse très courte permettant de comprendre immédiatement l'orientation de son appréciation (favorable, réserves, défavorable ou limites pertinentes, sans taxonomie imposée), et fournit un accès au bilan exact. Deux ou trois lignes constituent une intention de concision, pas une contrainte technique de longueur.
- Le bilan complet est consultable dans Résultats & preuves. Une consultation rapide dans la visionneuse latérale de Travail, selon le mécanisme existant des contrats/documents, est une orientation UX confirmée comme piste à instruire, sans nouvelle visionneuse ni copie concurrente. La réponse peut proposer cet accès ; le Pilote choisit de consulter ou non.
- La recommandation de Nora est indispensable à la valeur du bilan. **Proposition à discuter :** la recommandation argumentée appartient au bilan durable ; la synthèse conversationnelle mentionne l'orientation ou la prochaine action déterminante si utile, sans dupliquer l'analyse ni imposer d'interaction. Aucun lancement ou effet automatique.
- Le bilan est rattaché à la réalisation et au contrat exact autorisé. Les autres réalisations et bilans sont des sources, pas des résultats implicitement requalifiés. L'historique et la provenance sont conservés. Orientation Morris du 13/12 : éviter le versionnement métier des bilans et privilégier les compléments au bilan initial. La simple discussion ne modifie pas silencieusement le bilan ; la proposition détaillée de complément et de rectification figure au §5.3.5.
- Un bilan défavorable ou limité peut être correctement produit. Le bilan ne crée aucune acceptation, aucun gate de réception ni obligation de continuer sur le sujet. Le Pilote peut ignorer la recommandation et aborder immédiatement un autre sujet. Si un acte ultérieur requiert une autorisation existante, elle s'applique à cet acte, non à la consultation du bilan.
- Nora ne confirme l'enregistrement que lorsque Studio a effectivement matérialisé le résultat. En cas d'échec, présenter la réalité, préserver les acquis selon les mécanismes existants et permettre une reprise proportionnée. Pas de second moteur.

**À approfondir :** contenu libre de Nora et niveau minimal de structuration pour le bilan, articulation de la recommandation entre bilan et message court, consultation dans la visionneuse existante, modalités de complément et de rectification, références exactes et présentation dans les surfaces. Aucune structure physique, taxonomie obligatoire, politique d'autorité, migration ou suppression n'est arrêtée. Le contrat fonctionnel reste candidat en attente de discussion et de validation finale.

### 3.6. Contenu libre et structuration minimale — proposition candidate

**Question à résoudre :** quelles informations doivent être explicitement fournies par Nora pour que Studio puisse restituer son bilan sans en interpréter le contenu ? Ne structurer que ce qui sert un usage produit identifiable. Ne pas confondre une structure de transport, une organisation éditoriale et un modèle physique de données.

**Capitalisation as-built sur main@3532536d :**

- `web/src/domains/proofs/realization-analysis.ts`, L37–70 : le modèle historique RealizationAnalysis contient opinion, objective, summary, works, appreciation, criteriaLimits, gaps (nature, critère, constat, références, impact, gravité, recommandation, statut), impacts, recommendations, consultedRefs, accessLimits, identités et provenance. L274–334 : Studio reconstruit un texte à partir de ces données suivant des intitulés prédéfinis et conserve également une représentation structurée. La production est historiquement liée à un qualificationId (L662–682). Ces éléments constituent un inventaire de réutilisation, pas une obligation de conserver la même granularité ou les mêmes catégories.
- `web/src/components/figma/RealizationBilan.tsx`, L354–407 : le composant reçoit l'avis structuré, le verdict et les rubriques historiques, le Markdown, le dossier et les pièces ; pas de décision de suppression avant étude des usages réels et de l'historique.
- `web/src/db/schema.ts`, L1072–1100 : realization_qualifications dispose déjà de liens projet/Pilote/tentative, d'une analyse Markdown, d'un verdict, de rubriques et d'un historique. Le choix du stockage et de la compatibilité n'est pas arrêté.
- `web/src/domains/conversation/cursor-contract-production-tool.ts`, L128–174, et `conversation/service.ts` : la production typée de contrat capture une mission structurée et un contenu libre, distincts de la réponse conversationnelle ; l'enregistrement effectif relève de Studio. Le chemin document dispose également de documentProposal/contentMarkdown (service.ts, L3805–3816). Cette séparation entre production, matérialisation et restitution est le principe à capitaliser, sans imposer au bilan les critères, gates, identités d'autorité ni le schéma du contrat.

**Trois familles d'informations distinctes :**

1. Faits déjà détenus par Studio ou les services propriétaires : projet, intervention, contrat/version effectivement autorisés, tentative, état réel, dates, références des trois restitutions, productions détenues et observations Git accessibles. Studio rattache ces informations à leurs sources exactes, ne demande pas à Nora de les recréer et ne leur attribue aucune conformité.
2. Production cognitive Nora : contenu complet de l'analyse, synthèse courte, recommandation et références pertinentes de l'investigation. Nora choisit les constats et la profondeur utiles, confronte attendu/réel, distingue déclaration et preuve, explicite écarts, impacts et limites significatifs. Elle rédige et organise l'analyse naturellement.
3. Métadonnées techniques d'enregistrement et de provenance : identité effective, corrélation du travail et du bilan, source/versions, auteur/provenance réelle, date, éventuels compléments et confirmation d'enregistrement. Studio les établit ou les conserve à partir des mécanismes existants ; aucune valeur métier de validation n'en découle.

**Proposition de contrat d'information de la production Nora (non validée) :**

| Composante | Contenu et usage |
| --- | --- |
| Synthèse courte | Orientation générale de l'analyse et point déterminant ; réutilisable dans le message conversationnel et en première lecture du bilan. Pas d'avis calculé par Studio. |
| Analyse complète | Contenu rédactionnel libre (Markdown envisageable comme pour les documents/contrats), avec titres, paragraphes, listes, tableaux ou références choisis par Nora. Couvre les questions fonctionnelles du §3.4 et les informations D8 applicables, y compris les écarts et limites qui changent la conclusion. Pas de taille minimale, plan imposé, rubrique vide artificielle ni statut de traitement obligatoire par écart. |
| Recommandation | Contenu libre, rattaché au bilan et directement présentable ; expose la suite utile et ses raisons, ou l'absence de suite particulière. Ne crée ni tâche, ni acte de décision, ni gate. Elle peut être mentionnée brièvement dans le chat. |
| Sources pertinentes | Références des sources réellement mobilisées, et limites/contradictions explicites lorsque déterminantes. Utiliser les identités, versions et journaux existants pour distinguer consulté, observé, déclaré, inaccessible et non établi ; ne pas demander de reconstituer des faits techniques, inventer des liens ni assimiler automatiquement toute consultation à une preuve. Les pièces de la tentative restent accessibles selon leurs droits, même non mobilisées dans l'analyse. |

La synthèse et la recommandation sont des éléments rédactionnels indépendamment présentables, non des conclusions calculées. L'analyse complète est la substance du bilan, pas une transcription brute de la conversation ou des restitutions. Ces composantes décrivent des besoins fonctionnels ; elles ne prescrivent ni quatre colonnes ni un nouvel outil, format JSON, enum, table ou moteur. La vue dédiée et la visionneuse lisent le même bilan ; le message court peut reprendre la synthèse avec l'accès au bilan, après enregistrement réel. Aucune seconde analyse n'est nécessaire pour produire ce message.

**Structuration supplémentaire à justifier par l'UX :** un avis synthétique explicite (favorable, réserves, défavorable, non démontré), des écarts individualisés, des regroupements par critères ou des références détaillées ne deviennent des champs supplémentaires que si leur exploitation autonome apporte une valeur réelle (par exemple filtrage ou navigation utile). Privilégier les données déjà disponibles. Ne pas introduire score, règle de conformité, classement de risque ou workflow de suivi d'écarts par anticipation. Si une information doit être exploitée comme donnée, la transmettre explicitement plutôt que déduire son sens par parsing lexical de l'analyse libre. Ce principe n'interdit pas la restitution de détails dans le contenu rédactionnel et ne supprime pas les informations applicables exigées par D8 §8.2.

**Exemple fonctionnel fictif de production, non verdict Procura :** une synthèse indique qu'une conception documentaire répond globalement à la demande mais laisse deux arbitrages ouverts ; l'analyse explique les attentes, constats, sources et limites, sans inventer des tests ; la recommandation propose de traiter ces arbitrages avant implémentation ; les liens donnent accès au document produit et aux sources effectivement lues. La conversation annonce le bilan et reprend l'orientation en quelques lignes. Le Pilote peut consulter, discuter ou changer de sujet.

**Conséquence pour N08 :** l'analyse, ses acquis, ses réserves, ses sources et sa recommandation doivent être retrouvables par Nora dans les travaux suivants, sans extraction automatique de tâches ni nouvelle gouvernance. La consultation d'un bilan et l'ajout d'un complément restent distincts. Les faits et appréciations historiques ne sont pas réécrits rétroactivement.

**Complément v0.5 :** la présentation à trois onglets et les quatre sections de l'analyse sont confirmées au §4. La synthèse courte reste distincte en tête. La recommandation est dans le bilan, éventuellement résumée en conversation. La transmission des sections, leurs données et références, les compléments et la persistance restent à instruire sur les mécanismes existants. Aucun choix d'architecture technique ni nouveau stockage autorisé.

## 4. Partie fonctionnelle — restitution au Pilote

**Orientation UX validée par Morris le 13/12/2026, sur la base du wireframe interactif présenté dans la conversation :** conserver l'organisation à deux panneaux et simplifier les quatre onglets existants en trois. Les précisions ci-dessous constituent le contrat visuel fonctionnel de référence du candidat N07 ; elles ne sont ni une maquette pixel-perfect ni une preuve runtime. La validation finale de l'ensemble du dossier et le GO de construction restent distincts.

### 4.1. Structure commune

- Conserver l'espace projet et la navigation globale existante. Pas de sélecteur de projet supplémentaire dans Résultats & preuves. Le sélecteur du prototype servait uniquement à illustrer plusieurs cas.
- Panneau gauche : conserver l'arborescence des réalisations regroupées par intervention, avec titres métier lisibles, sélection et dépliage. Ne pas exposer les identifiants techniques dans la lecture nominale. Distinguer une réalisation dont le dossier factuel est consultable d'un bilan effectivement produit par Nora ; ne pas présenter un bilan fictif.
- Panneau droit : en-tête léger commun aux onglets, avec intervention, titre de réalisation, version du contrat autorisé, tentative, état réel et dates pertinentes disponibles. Conserver l'accès « Voir le contrat ». Le bouton « Voir les restitutions » du prototype est supprimé : l'onglet Sources & preuves remplit cette fonction. Pas de duplication d'action ou de nouveau contrôle de réception. L'accès au suivi existant peut être conservé s'il apporte un usage distinct, sans multiplication de CTA.
- Trois onglets, dans cet ordre : **Analyse Nora** (par défaut lorsque le bilan existe), **Livrables & vérifications**, **Sources & preuves**. Les trois encadrés de l'ancien écran Exécution / Conformité / Analyse Nora ne doivent pas recréer une qualification métier de Studio ni une hiérarchie de validations. L'état factuel de l'exécution reste accessible. La conclusion est celle de Nora, non une condition de poursuite.

### 4.2. Onglet Analyse Nora — contrat de présentation

En tête : une synthèse courte, qui permet de saisir l'appréciation générale de Nora sans lire tout le bilan. L'avis est consultatif ; aucune taxonomie, couleur de verdict ou statut d'autorité supplémentaire n'est imposé par la validation du wireframe. La même orientation alimente la courte restitution conversationnelle après enregistrement.

Quatre sections principales, présentées dans cet ordre, avec **un séparateur horizontal fin et systématique entre chacune d'elles**. Des liens d'accès aux sections sont possibles comme dans le wireframe ; pas de nouvelle navigation concurrente.

| Section visible | Contenu et responsabilité |
| --- | --- |
| Analyse détaillée | Analyse complète et approfondie de Nora, adaptée à la réalisation, ses attentes, ses résultats et ses sources. Le contenu interne et son plan sont libres : Nora choisit les titres, sous-titres, paragraphes, listes à puces, tableaux et références utiles. Aucun sous-titre, formulaire, nombre de critères, longueur ou champ interne obligatoire. |
| Écarts, réserves et limites | Nora expose les écarts, insuffisances de preuve, réserves, contradictions ou risques pertinents et leur signification. Si aucun écart n'est identifié, l'indiquer honnêtement et à la portée analysée ; ne pas fabriquer de carte d'écart ou de statut. |
| Impact sur le projet | Nora explique les conséquences utiles sur la trajectoire, les dépendances, les acquis et la suite, ou l'absence d'impact établi. |
| Recommandation | Nora donne une suite argumentée et proportionnée ; le Pilote reste libre de l'exploiter, de la discuter ou de changer de sujet. Aucune action automatique. |

Ces quatre sections constituent la structure de présentation commune, **pas quatre analyses indépendantes ni une grille de complétude métier contrôlée par Studio**. Avec la synthèse introductive et les pièces accessibles dans les autres onglets, elles couvrent les finalités du §3.4 et les informations pertinentes de D8 §8.2. Le contenu des sections varie avec le contexte ; une absence ou une non-applicabilité significative est présentée sobrement. Nora reste seule responsable du sens de l'analyse, y compris de l'appréciation de suffisance. Ne pas imposer de plan interne préfabriqué.

Studio assure la qualité de présentation : typographie, hiérarchie lisible des titres et sous-titres, rendu correct des listes à puces et tableaux, espacement, largeur de lecture, séparateurs fins, contraste et accès aux références. Capitaliser sur le rendu Markdown/les composants existants lorsque possible ; pas de reformulation cognitive, extraction sémantique ou nouvelle qualification. Affiner les détails de rendu avec Cursor lors de la construction, en vérifiant le résultat dans le navigateur. Les sections principales doivent rester distinctes, y compris entre Impact et Recommandation ; ne pas découper l'analyse détaillée en une mosaïque de petites cartes imposées.

### 4.3. Onglet Livrables & vérifications

Structure de référence du wireframe confirmée : inventaire des livrables et fichiers pertinents, action (création/modification etc.), référence et observation, accès à la production réelle ; tests et contrôles avec résultat, origine et distinction déclaré/observé/vérifié ; informations de publication Git utiles (branche, commit, portée) lorsque applicables. Réutiliser les données objectives disponibles chez Studio ; Nora complète, si nécessaire, les informations issues de ses lectures et appréciations. Pas de moteur d'extraction systématique ni de collecte supplémentaire par principe. La qualification cognitive reste dans Analyse Nora. Adapter à la mission : une analyse sans livrable métier ou une mission documentaire sans test exécuté n'est pas artificiellement incomplète. Les absences attendues ou non établies sont distinguées, sans tableaux vides trompeurs.

### 4.4. Onglet Sources & preuves

Structure de référence du wireframe confirmée : accès aux pièces originales de la réalisation (contrat exact, rapport SDK, Review Handoff, productions Git si applicables) et aux autres sources pertinentes de l'investigation (documents, bilans antérieurs, sources Git, références externes autorisées). Distinguer pièce disponible et source effectivement consultée ; un lien ne démontre pas à lui seul une conclusion. Réutiliser les lecteurs et visionneuses existants et maintenir les droits applicables. Les références techniques exactes, SHA, empreintes et autres détails utiles restent consultables ici, sans encombrer le bilan principal. Préserver les trois restitutions distinctes ; aucun nouveau format ou manifeste obligatoire.

### 4.5. Continuité conversationnelle et consultation

Travail reste le canal d'investigation, de l'annonce synthétique et de la discussion. Résultats & preuves reste la surface de référence du bilan complet ; Exécution assure la continuité depuis la tentative. Après enregistrement réel, Nora annonce la disponibilité, résume brièvement sa conclusion et donne un accès au bilan exact. « En discuter avec Nora » ouvre le parcours de discussion ordinaire avec la référence utile, sans action de gouvernance ni obligation de traitement. La consultation rapide via la visionneuse latérale existante dans Travail reste à qualifier techniquement ; elle doit restituer le même bilan, sans copie concurrente. Le Pilote peut quitter l'écran ou changer de sujet librement.

### 4.6. Références de conception et suite

Le wireframe interactif présenté à Morris le 13/12/2026 a utilisé les réalisations historiques Procura S4/S5 (§3.3) et un exemple de revue engineering : [Review Pack N05–N06](https://github.com/mcleland147/sfia-workspace/blob/6aa350e9e3f69ff6d206cbc5a43184dd7e325634/sfia-review-handoff/latest-chatgpt-review.md). Les appréciations de démonstration étaient illustratives, pas des bilans N07 produits. Le sélecteur de projet et le raccourci Voir les restitutions sont explicitement rejetés pour le produit. Les captures existantes et le code `RealizationBilan.tsx` constituent le point de départ de l'adaptation, non le contrat visuel cible. Précision Morris du 13/12 : les écrans Figma existants restent consultables ; le compte ne permet plus leur édition ou la création de nouvelles maquettes, selon Morris. Cursor peut les consulter si son accès effectif le permet, pour la cohérence avec l'existant. Aucun nouvel écran Figma n'est requis. La référence HTML autonome des trois onglets est conservée au §4.7. Elle porte uniquement sur le panneau droit, et non sur la refonte de l'espace projet ni de l'arborescence à gauche.

La prochaine étape consiste à établir la correspondance des informations avec ces trois onglets et quatre sections, en distinguant données déjà détenues, contenu libre produit par Nora et références nécessaires. Définir ensuite la transmission, la persistance et les projections sur les mécanismes existants ; ne pas confondre structure de présentation et schéma physique. La taxonomie d'avis, la représentation éventuelle des écarts en données, les modalités de complément et les protections techniques restent à instruire, seulement selon les usages réels. Pas de nouveau gate ou moteur.

### 4.7. Référence visuelle autonome — panneau droit, trois onglets

**Orientation Morris confirmée le 13/12/2026 :** utiliser le wireframe approuvé comme base visuelle de l'évolution ciblée du panneau droit de Résultats & preuves. Le panneau gauche reste sensiblement identique ; pas de refonte globale, pas de dépendance à Figma. Retirer les éléments superflus et privilégier une lecture rédactionnelle continue de l'analyse, plutôt qu'une mosaïque de cartes.

Le bloc HTML ci-dessous est une reconstitution autonome du prototype conversationnel avec les corrections Morris : aucun sélecteur de projet ni raccourci Voir les restitutions, accès Voir le contrat conservé, trois onglets, analyse libre avec titres/listes et séparateurs fins entre ses quatre sections. Les tableaux et les accès aux pièces sont conservés dans les deux onglets complémentaires. Les données d'exemple Procura S5 sont illustratives ; il ne s'agit pas d'une qualification N07 réelle. Les références Git historiques sont celles décrites au §3.3. Les textes originaux du contrat et du SDK ne sont pas inclus ; les accès correspondants sont explicitement simulés.

**Utilisation par Cursor lors d'un futur mandat de construction :** lire d'abord les §§4.1–4.5, extraire intégralement le bloc HTML situé entre les deux marqueurs ci-dessous dans un fichier local temporaire `wireframe-bilan-n07.html`, l'ouvrir dans un navigateur et sélectionner chacun des trois onglets. La maquette ne requiert ni installation ni service externe. Les liens Git sont des références de démonstration ; les modales illustrent les accès, pas leur implémentation cible. Reprendre la hiérarchie, l'espacement, les séparateurs, la lisibilité et la répartition des informations, tout en réutilisant les composants, styles, mécanismes de navigation et visionneuses existants de Studio. Les couleurs, dimensions et exemples de texte ne sont pas une obligation pixel-perfect. Ne pas copier les données fictives ou le code de démonstration dans le produit, créer un deuxième écran, ni déduire une autorisation de construction de cette annexe.

**Contrôle de la référence :** rendu des trois onglets dans Chromium local, captures visuellement inspectées et navigation des trois onglets, ouverture/fermeture de l'aperçu SDK et lien vers Sources & preuves testés sans erreur JavaScript. Cela qualifie uniquement la maquette autonome, pas l'application Studio. Les trois captures PNG ont été exportées dans la conversation ; le code HTML reproductible est intégré ici, dans le seul fichier Git autorisé. Aucun fichier binaire supplémentaire n'est publié.

<!-- BEGIN WIREFRAME BILAN N07 -->
```html
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>SFIA Studio Next — Référence visuelle N07</title>
<style>
:root{color-scheme:dark;--bg:#10141e;--panel:#151b29;--surface:#1a2334;--line:#303a50;--text:#e9edf7;--muted:#a3b0c7;--accent:#a9a2ff}
*{box-sizing:border-box}body{margin:0;padding:24px;background:var(--bg);color:var(--text);font:14px/1.6 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}main{max-width:1000px;margin:auto}.context{color:var(--muted);font-size:12px;margin:0 0 12px}.panel{background:var(--panel);border:1px solid var(--line);border-radius:11px;overflow:hidden}header{padding:22px 26px 18px;border-bottom:1px solid var(--line)}.eyebrow{font-size:11px;font-weight:650;color:var(--accent);letter-spacing:.3px}h1{font-size:23px;line-height:1.35;margin:5px 0 8px}h2{font-size:18px;margin:0 0 12px}h3{font-size:15px;margin:18px 0 5px}p{margin:6px 0 12px}ul{padding-left:22px;margin:8px 0 12px}li+li{margin-top:5px}.meta,.muted,small{color:var(--muted)}.meta{font-size:12px}button,a{font:inherit}button{cursor:pointer;border:1px solid #3b465d;border-radius:6px;background:#1a2333;color:var(--text);padding:7px 12px}button:hover{background:#28334a}button:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}nav{display:flex;padding:0 18px;border-bottom:1px solid var(--line);gap:8px}nav button{flex:1;background:none;border:0;border-bottom:2px solid transparent;border-radius:0;color:var(--muted);padding:14px 5px;font-weight:600}nav button[aria-selected="true"]{border-bottom-color:var(--accent);color:var(--accent);background:#1b2233}.view{padding:24px 26px}.view[hidden]{display:none}.summary{padding:15px 18px;border-left:3px solid var(--accent);background:#1c2539;border-radius:6px;margin-bottom:24px}.summary p{margin:5px 0 0}.summary strong{font-size:15px}.jump{display:flex;flex-wrap:wrap;gap:12px;font-size:12px;margin:-8px 0 24px}.section{scroll-margin:16px}.section+.section{border-top:1px solid var(--line);margin-top:24px;padding-top:24px}.recommend{background:#20283b;border:1px solid #454567;border-radius:8px;padding:14px 16px}.recommend p{margin:0}.stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:22px}.stat{background:var(--surface);border:1px solid var(--line);border-radius:7px;padding:12px 15px}.stat strong{display:block;font-size:17px;margin-top:3px}table{border-collapse:collapse;width:100%;font-size:13px;margin:10px 0 18px}th,td{text-align:left;padding:11px 12px;border-bottom:1px solid var(--line);vertical-align:top;overflow-wrap:anywhere}th{background:#222c40;color:var(--muted);font-size:12px;font-weight:550}.source{display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid var(--line);border-radius:7px;background:var(--surface);padding:12px 15px;margin:8px 0}.source strong{display:block}.source small{display:block;margin-top:3px}.source a,.source button{flex-shrink:0;font-size:12px}.ref{background:var(--surface);border:1px solid var(--line);border-radius:7px;padding:14px;overflow-wrap:anywhere}.ref code{font-size:12px;color:#c5cde1}footer{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 26px;border-top:1px solid var(--line)}dialog{max-width:min(560px,90vw);border:1px solid var(--line);border-radius:9px;padding:22px;background:var(--panel);color:var(--text)}dialog::backdrop{background:#070a12bb}.note{font-size:12px;color:var(--muted);margin:12px 0 0}.note p{margin:0} @media(max-width:600px){body{padding:10px}header,.view,footer{padding:16px}nav{padding:0 6px;gap:0}nav button{font-size:11px}h1{font-size:19px}.stats{grid-template-columns:1fr}.source{align-items:flex-start}th,td{padding:8px 6px}}@media print{body{padding:0}.view[hidden]{display:block}.view{break-before:page}nav,.jump,footer,button{display:none!important}.panel{border:0}}
</style>
</head>
<body>
<main>
<p class="context">SFIA Studio / Procura / Résultats &amp; preuves — panneau droit uniquement · référence visuelle de conception</p>
<article class="panel">
<header>
<div class="eyebrow">Traçabilité des décisions d’approbation dans Procura</div>
<h1>Document technique sur les refus d’approbation Procura</h1>
<p class="meta">Contrat V2 · Tentative 1 · Exécution terminée (historique)</p>
<button data-dialog="contract">Voir le contrat</button>
</header>
<nav role="tablist" aria-label="Bilan de réalisation">
<button id="tab-analysis" role="tab" aria-controls="analysis" aria-selected="true">Analyse Nora</button>
<button id="tab-work" role="tab" aria-controls="work" aria-selected="false">Livrables &amp; vérifications</button>
<button id="tab-sources" role="tab" aria-controls="sources" aria-selected="false">Sources &amp; preuves</button>
</nav>
<div id="analysis" class="view" role="tabpanel" aria-labelledby="tab-analysis">
<div class="summary"><div class="eyebrow">Synthèse du bilan</div><strong>Favorable sur la portée documentaire</strong><p>Le livrable de conception est publié et s’appuie sur l’analyse précédente. Il distingue l’éligibilité de la décision de workflow. Les arbitrages métier restent ouverts avant une implémentation.</p></div>
<div class="jump"><a href="#detail">Analyse détaillée ↓</a><a href="#limits">Écarts &amp; limites ↓</a><a href="#impact">Impact ↓</a><a href="#recommend">Recommandation ↓</a></div>
<section class="section" id="detail"><h2>Analyse détaillée</h2><p class="muted">Objectif : concevoir et publier un document technique à partir de l’analyse préalable, sans modification de code ni exécution de tests selon le handoff.</p><h3>Adéquation du livrable</h3><p>Le document sépare le fonctionnement existant des propositions de conception et identifie trois scénarios distincts :</p><ul><li>Refus définitif de la demande.</li><li>Retour pour correction.</li><li>Nouvelle soumission après correction.</li></ul><h3>Continuité avec les travaux antérieurs</h3><p>Le document référence explicitement l’analyse S4. Le résultat REFUSE du module d’éligibilité ne constitue pas une décision métier persistée.</p><h3>Respect du périmètre et vérifications</h3><p>Le commit historique contient le document de conception et le Review Handoff, sans fichier de code métier dans ce diff. La revalidation de la base Git et l’absence de tests exécutés sont déclarées par Cursor.</p><a href="#sources" data-tab="sources">Consulter les sources de l’analyse ↗</a></section>
<section class="section" id="limits"><h2>Écarts, réserves et limites</h2><h3>Périmètre de la preuve</h3><p>La publication documentaire est vérifiable dans Git ; elle ne démontre ni l’implémentation ni le comportement du futur workflow.</p><h3>Arbitrages métier ouverts</h3><p>Les règles de refus définitif, de correction et de nouvelle soumission restent à arbitrer. Elles ne constituent pas des décisions validées.</p></section>
<section class="section" id="impact"><h2>Impact sur le projet</h2><p>Le document fournit une base exploitable pour préparer la suite, sans modifier le comportement du produit.</p></section>
<section class="section" id="recommend"><h2>Recommandation</h2><div class="recommend"><p>Arbitrer les règles métier ouvertes avant de préparer la réalisation de la couche de décision et de persistance. Conserver la séparation entre éligibilité et workflow.</p></div></section>
</div>
<div id="work" class="view" role="tabpanel" aria-labelledby="tab-work" hidden>
<h2>Résultats de la réalisation</h2><div class="stats"><div class="stat"><small>Livrables métier</small><strong>1 document</strong></div><div class="stat"><small>Tests &amp; contrôles</small><strong>Pas de tests exécutés</strong></div></div>
<section class="section"><h2>Inventaire des livrables</h2><table><thead><tr><th>Fichier</th><th>Action</th><th>Observation</th></tr></thead><tbody><tr><td><a href="https://github.com/mcleland147/chantiers360/blob/900750a8175a703578b1013754236b80039f26ac/procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md" target="_blank" rel="noopener">APPROVAL-REFUSAL-DESIGN.md ↗</a></td><td>Création</td><td>Commit vérifié</td></tr></tbody></table><p class="muted">Le Review Handoff reste une restitution distincte, non un livrable métier.</p></section>
<section class="section"><h2>Tests et vérifications</h2><table><thead><tr><th>Contrôle</th><th>Résultat</th><th>Origine</th></tr></thead><tbody><tr><td>Base Git</td><td>Revalidée</td><td>Déclaré par Cursor</td></tr><tr><td>Tests / build</td><td>Non exécutés</td><td>Hors périmètre déclaré</td></tr></tbody></table><p class="muted">Une déclaration de test n’est pas assimilée à une preuve d’exécution observée.</p></section>
<section class="section"><h2>Publication Git</h2><div class="ref"><small>Branche</small><br><code>procura/approval-refusal-design-efx_f0794e2e</code><hr style="border:0;border-top:1px solid var(--line)"><small>Commit de référence</small><br><a href="https://github.com/mcleland147/chantiers360/commit/900750a8175a703578b1013754236b80039f26ac" target="_blank" rel="noopener"><code>900750a8175a703578b1013754236b80039f26ac</code> ↗</a></div></section>
</div>
<div id="sources" class="view" role="tabpanel" aria-labelledby="tab-sources" hidden>
<section class="section"><h2>Restitutions et pièces de la réalisation</h2><p class="muted">Retrouver les originaux et leurs références exactes.</p>
<div class="source"><div><strong>Contrat d’exécution autorisé</strong><small>Version 2 · référence historique</small></div><button data-dialog="contract">Consulter</button></div>
<div class="source"><div><strong>Rapport SDK original</strong><small>Reçu selon le suivi historique</small></div><button data-dialog="sdk">Consulter</button></div>
<div class="source"><div><strong>Review Handoff métier</strong><small>Git · 900750a8 · consulté pour la conception</small></div><a href="https://github.com/mcleland147/chantiers360/blob/900750a8175a703578b1013754236b80039f26ac/procura/approval-eligibility/REVIEW-HANDOFF.md" target="_blank" rel="noopener">Consulter ↗</a></div>
<div class="source"><div><strong>APPROVAL-REFUSAL-DESIGN.md</strong><small>Production métier · 900750a8</small></div><a href="https://github.com/mcleland147/chantiers360/blob/900750a8175a703578b1013754236b80039f26ac/procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md" target="_blank" rel="noopener">Consulter ↗</a></div></section>
<section class="section"><h2>Sources complémentaires</h2><div class="source"><div><strong>Analyse antérieure des refus</strong><small>Review Handoff S4 · af5c4879</small></div><a href="https://github.com/mcleland147/chantiers360/blob/af5c4879e98fe4cc10f6536c56a1da9e3e6094e9/procura/approval-eligibility/REVIEW-HANDOFF.md" target="_blank" rel="noopener">Consulter ↗</a></div></section>
<section class="section"><h2>Traçabilité technique</h2><div class="ref"><small>Dépôt</small><br><code>mcleland147/chantiers360</code><br><small>Commit de publication</small><br><code>900750a8175a703578b1013754236b80039f26ac</code><br><small>Branche</small><br><code>procura/approval-refusal-design-efx_f0794e2e</code></div></section>
</div>
<footer><small>Un seul bilan · lecture et discussion libres</small><button data-dialog="chat">En discuter avec Nora ↗</button></footer>
</article>
<div class="note"><p>Maquette autonome, non runtime. Les appréciations sont illustratives, pas des bilans N07 produits. Les références Git sont historiques ; les originaux SDK et contrat ne sont pas inclus.</p></div>
</main>
<dialog id="contract"><h2>Contrat d’exécution — V2</h2><p>Dans Studio, cet accès ouvre le contrat exact autorisé. Son texte original n’est pas disponible dans cette maquette.</p><form method="dialog"><button>Fermer</button></form></dialog>
<dialog id="sdk"><h2>Rapport SDK original</h2><p>Le suivi historique atteste sa réception. Son contenu intégral n’est pas disponible ici. Le produit doit ouvrir l’original, non un texte reconstitué.</p><form method="dialog"><button>Fermer</button></form></dialog>
<dialog id="chat"><h2>En discuter avec Nora</h2><p>Dans Studio, cet accès ouvre la conversation ordinaire avec la référence du bilan. La maquette ne transmet aucun message ni ne lance d’action.</p><form method="dialog"><button>Fermer</button></form></dialog>
<script>
const tabs=[...document.querySelectorAll('[role=tab]')];
function show(id){tabs.forEach(t=>{const active=t.getAttribute('aria-controls')===id;t.setAttribute('aria-selected',String(active));document.getElementById(t.getAttribute('aria-controls')).hidden=!active;});}
tabs.forEach(t=>t.addEventListener('click',()=>show(t.getAttribute('aria-controls'))));
document.querySelectorAll('[data-tab]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();show(a.dataset.tab);document.querySelector('nav').scrollIntoView();}));
document.querySelectorAll('[data-dialog]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.dialog).showModal()));
</script>
</body>
</html>
```
<!-- END WIREFRAME BILAN N07 -->

### 4.8. Contrat de données Nora → Studio — proposition de conception

Le besoin découle des trois onglets validés et non d'un inventaire de champs historiques. Le présent contrat décrit l'information logique à transmettre et projeter, non un schéma JSON ou physique arrêté. Une seule production cognitive complète du bilan ; aucun nouveau moteur de qualification ni analyse supplémentaire pour alimenter les autres onglets.

**En-tête — identité et contexte de consultation :** intervention, titre de réalisation, contrat/version exacts, tentative, état réel, dates connues, références d'accès au contrat et au suivi. Studio les résout auprès des propriétaires D7/D8 à partir de la tentative effectivement ciblée ; Nora ne les recopie pas et ne fabrique pas d'identifiants. Le lien avec la cible, le projet/Pilote, le travail cognitif, la provenance, la date et l'identité stable du bilan relèvent de l'enregistrement applicatif. Les références antérieures ou externes ne deviennent pas des cibles de requalification.

**Onglet Analyse Nora — cinq contenus rédactionnels séparément présentables :**

| Information logique | Fournisseur | Usage |
| --- | --- | --- |
| Synthèse courte | Nora | Première lecture et message conversationnel concis après enregistrement |
| Analyse détaillée | Nora | Contenu complet, librement organisé en Markdown, adapté à la mission |
| Écarts, réserves et limites | Nora | Raisonnement sur écarts, insuffisances de preuve, contradictions et risques ; texte libre |
| Impact sur le projet | Nora | Conséquences contextualisées ; texte libre |
| Recommandation | Nora | Suite proposée et argumentée ; texte libre, aucun effet ni obligation |

Studio applique le contrat visuel §4.2 à ces contenus. Il ne découpe pas un texte global par reconnaissance de titres, ne reconstitue pas le raisonnement et ne calcule pas un verdict. Les cinq contenus correspondent à cinq zones utiles, pas nécessairement à cinq colonnes de base ou à cinq appels. Leur présence structure la présentation ; elle n'impose ni longueur minimale ni sous-titres internes, ni affirmation de conformité. Une non-applicabilité ou une limite réelle peut être formulée en une phrase. Aucun avis énuméré supplémentaire, score, gravité ou statut de traitement par écart n'est nécessaire pour l'UX validée ; ne pas en créer par anticipation. La conservation éventuelle des champs historiques pour compatibilité reste à instruire.

**Onglet Livrables & vérifications — projection des faits disponibles et compléments utiles :**

| Élément | Source prioritaire | Complément Nora si nécessaire |
| --- | --- | --- |
| Fichier/livrable, opération, référence de consultation | Production détenue, diff Git ou autres observations déjà corrélées | Identifier un livrable/une modification déclarés dans le rapport ou vérifiés lors de sa propre lecture |
| Test ou contrôle, résultat, portée et origine | Traces réellement détenues et informations de restitution déjà structurées | Restituer les tests/contrôles lus dans le rapport ou le handoff, en les attribuant à Cursor ; indiquer ce que Nora a effectivement vérifié |
| Publication Git (branche, commit, portée) | Données D7/D9 observées et disponibles | Compléter par références et constats issus des consultations Git autorisées ; ne pas convertir une déclaration en publication constatée |

Constat as-built sur main@3532536d : `realization-dossier.ts` L29–86 définit FactList, DossierFact, RestitutionReading, les identités, les listes de fichiers/tests et les observations ; L207–285 exploite le manifeste lorsqu'il existe, le résultat de validateSdkReportText et les productionRefs Git. `qualification/route.ts` L79–141 projette encore plusieurs listes directement depuis le manifeste. Sans ancien format structuré, des listes peuvent rester inconnues alors que le texte original est accessible. Ne pas réintroduire de manifeste ni de format de rapport obligatoire pour remplir le tableau. La présence d'un champ ne prouve pas sa couverture effective. Réutiliser les données établies ; laisser Nora proposer les compléments utiles sous forme directement présentable, avec référence et nature de l'observation. Si une liste n'est pas établie, la présenter comme telle ; ne pas la confondre avec une liste vide constatée ou un élément non applicable.

**Onglet Sources & preuves :** Studio expose les restitutions et leurs références détenues, l'accès courant et les métadonnées exactes. Nora désigne les références effectivement pertinentes pour l'analyse (contrat, documents, anciens bilans, Git, autres sources autorisées). Exploiter le journal de lectures existant et les références résolues, sans reconstruire artificiellement les sources. Une pièce disponible mais non lue reste consultable comme pièce de la réalisation, non comme source consultée. Les éventuels compléments de Nora identifient la source, la version ou le périmètre et ce qu'elle permet d'établir. Une référence non résolue ne doit pas devenir un lien de preuve vérifié. Les droits restent appliqués lors de la consultation et les contenus dérivés sensibles suivent les protections existantes.

**Règle de composition candidate :** présenter les observations propriétaires sans modification de leur nature ; ajouter les compléments Nora avec attribution et référence, éviter les doublons par identité de source lorsque cela est possible, sans rapprochement sémantique complexe. En cas de divergence, conserver les deux origines et laisser Nora expliquer l'écart dans son analyse. Un test déclaré PASS n'est pas un test observé PASS ; une lecture de code ne prouve pas son comportement runtime. Le bilan ne crée pas une nouvelle vérité Git. Les compléments de restitution ne modifient pas les pièces originales ou la source de vérité applicative. Aucun registre de faits parallèle ni moteur de déduplication global n'est demandé.

**Transmission et matérialisation — piste à qualifier :** réutiliser le principe de production typée déjà utilisé en N05 : un contenu explicitement destiné à être enregistré, distinct du texte de réponse. Dans `cursor-contract-production-tool.ts` L134–149 le tool capture les arguments sans écrire ; `conversation/service.ts` L2410–2440 effectue l'admission durable et vérifie la propriété du tour avant matérialisation. La production de bilan ne doit pas hériter du contrat d'exécution ou de ses gates. Évaluer une transmission unique comportant les cinq contenus, les compléments factuels utiles et les références pertinentes ; le contexte applicatif fournit l'identité exacte. Studio persiste, confirme le résultat réel et projette le même bilan dans les surfaces. Aucune relance cognitive dédiée à la mise en forme, aucun parsing de la réponse conversationnelle, aucun passage préalable par un verdict Studio. La synthèse conversationnelle courte est produite à partir de la même investigation et n'annonce l'enregistrement qu'après confirmation effective.

**Écart historique à traiter :** `realization-analysis.ts` L127–210 interprète une réponse JSON avec opinion obligatoire et références de journal ; L662–730 exige une qualificationId existante, un snapshot et une identité corrélée pour attacher l'analyse. La réutilisation des protections utiles et de la persistance doit être étudiée sans reconduire la dépendance au verdict préalable. La présence du stockage historique ne décide pas de son adaptation physique. À qualifier avant construction : consommateurs, compléments/historique, concurrence/reprise, limites de lecture, protection des droits, transmission des références, et exposition effective dans la conduite cognitive ordinaire. Les arbitrages de stockage, de schéma, de ressources et d'autorité restent distincts.

**Statut :** contrat logique accepté par Morris en conversation le 13/12/2026 pour la poursuite de la conception. Il concrétise l'UX confirmée sans figer la structure technique. Le prochain approfondissement porte sur la forme de transmission et l'adaptation des mécanismes existants ; aucune construction, migration ou suppression n'est autorisée par cette proposition.

## 5. Partie technique — état actuel et zones d'évolution

Constats de lecture Git sur la référence du dossier ; état local, DB, configuration effective et runtime NON OBSERVÉS. Aucun test exécuté dans le cadre de ce document. Les consommateurs et interactions restent à cartographier intégralement avant construction.

| Zone | Constat as-built ciblé | Instruction de conception |
| --- | --- | --- |
| `RealizationFollowup.tsx` / `CursorRealizationSurface.tsx` | « Consulter le bilan » et « Voir les résultats » appellent le même `onResults`, qui navigue vers Résultats & preuves. `openBilan` observe le dossier en lecture seule et peut afficher une qualification en attente. | Réutiliser la navigation et les projections ; distinguer la demande cognitive de la consultation. |
| Page projet / `conversation/service.ts` | « Reprendre avec Nora » rattache un dossier au compositeur et ouvre Travail sans envoi ; la commande de tour peut recevoir une référence de tentative, résolue côté serveur. | Étudier l'extension du mécanisme commun pour une demande explicite, corrélation et reprise. Pas de deuxième fil ni d'état concurrent. |
| `realization-discovery-tools.ts` | Découverte et lecture des restitutions existantes ; instruction restrictive sur le choix d'une tentative quand plusieurs existent ; lecture de bilan antérieur non exposée par cet outil. | Distinguer sélection de la cible et consultation de sources ; vérifier l'accès autonome à toutes les ressources pertinentes sans affaiblir les droits. |
| `d8-evidence-read.ts` / outils D8 | Lecteurs bornés à une tentative, pagination, contrôle des droits et empreintes ; budget partagé dans le parcours concerné. | Conserver les protections et lecteurs ; vérifier leur disponibilité dans le parcours ordinaire et leurs interactions avec la délégation. |
| `cognitive-policy.ts` / `nora-adapter.ts` | Profil opérationnel provisoire : 300k caractères partagés par génération, 50 appels D4/historique, 100 Git ; 32 tours SDK nominaux ; fenêtre textuelle 64k. | Maintenir les ressources initiales ; cartographier admission et consommation effective, y compris sources, métadonnées et enfants. |
| `run-nora-cognitive-turn.ts` / `cognitive-conductor.ts` / `cognitive-work.ts` | Acquis persistants et enveloppe cumulative ; valeurs par défaut 1M tokens réévaluation, 2M plafond, 120 segments, réserve 12k ; le chemin natif pose `continueWork = false`, pas de continuation générale automatique pour épuisement de caractères. | Instruire la continuation adaptative sur les mécanismes existants ; établir la frontière technique, conservation des acquis, reprise exacte, protections anti-boucle et comptabilisation. Ne pas réactiver l'ancien conducteur par inertie. |
| `realization-analysis.ts` / `nora-adapter.ts` | Ancien chemin `d8-nora` avec `maxSegmentsThisInvocation: 1`, exclusion de la délégation parallèle ordinaire ; chemin substitué non LIVE avec 16 appels/200k. Analyse liée à un `qualificationId`. | Éviter un mode cognitif D8 concurrent ; inventorier l'usage réel et aligner la production sur le parcours normal. Ne pas supprimer les protections de simulation ni revendiquer leur usage LIVE. |
| `cursor-autonomous-restitution.ts` | Pour les nouvelles réalisations sans qualification existante, collecte factuelle sans création automatique de verdict métier. | Conserver collecte, reprise, droits, observations et corrélation. |
| `studio-qualification.ts` / `qualification/route.ts` / `realizationQualifications` | Anciens chemins de verdict, qualification/requalification et rattachement d'avis ; stockage historique et lecture existants. | Qualifier les consommateurs et responsabilités KEEP / ADAPT / RETIRE ; préserver les faits, protections, historique et droits. Aucun choix de stockage/migration prématuré. |
| `restitution-format.ts` / `triple-restitution.ts` | Contrôle d'intitulés Markdown susceptible de classer un handoff accessible `INCOMPLETE`. Réserve connue, cause par ligne historique non attestée. | Aligner sur arbitrage existant : identité, intégrité, disponibilité et droits distincts de suffisance métier ; pas de réécriture rétrospective. |

### 5.1. Interfaces et responsabilités techniques à approfondir

D3 conduit l'investigation et la production ; D4 porte les objets de connaissance et leurs sources ; D5 porte la trajectoire ; D6 les décisions ; D7 le contrat, la tentative et les restitutions ; D8 le dossier factuel, les observations et le bilan durable ; D9 les références et droits Git. Le fonctionnement cible doit composer ces propriétaires, sans second registre ni second moteur.

La conception devra qualifier en particulier : exposition effective des outils au tour et aux spécialistes ; consultation des décisions, trajectoire et anciens bilans ; accès à plusieurs tentatives ; frontière des ressources ; admission d'une continuation ; corrélation du tour et du bilan ; idempotence, concurrence, reprise et vérité des effets ; compatibilité de l'historique et des droits ; projection des états dans les surfaces. Les changements de schéma, persistance structurante, sécurité, politique de ressources ou autorité nécessitent analyse d'impact et arbitrage Morris distinct.

### 5.2. Continuation cognitive adaptative — proposition technique

**Orientation fonctionnelle confirmée par Morris :** conserver 300 000 caractères comme enveloppe initiale de consultation, mais permettre une poursuite effective des lectures si Nora estime nécessaire d'approfondir. Ne pas augmenter arbitrairement les plafonds, ne pas demander au Pilote de poursuivre à chaque frontière intermédiaire, ne pas substituer une réponse partielle de principe au travail demandé. Une vraie limite technique ou de droits doit rester opposable et être exposée honnêtement. L'extension d'une enveloppe de consultation ne constitue ni une nouvelle autorisation métier, ni une augmentation du plafond global de tokens, ni une autorisation d'effet externe.

#### 5.2.1. Frontières distinctes et état as-built

| Frontière | Valeur de référence dans Git | Portée |
| --- | --- | --- |
| Fenêtre de lecture textuelle | 64 000 caractères nominal/max | Par lecture ; pagination, même identité/version/empreinte, demande inférieure possible ; métadonnées comprises dans l'enveloppe effective |
| Budget de consultation | 300 000 caractères | Partagé par génération opérationnelle, non équivalent au contexte fournisseur |
| Appels outils | 100 Git ; 50 D4/historique | Compteurs distincts ; couverture effective des autres lecteurs à vérifier |
| Runner SDK | 32 tours nominaux | Par invocation du Runner, distinct des appels HTTP et outils |
| Ressources cumulées | 1M tokens réévaluation, 2M plafond administratif, 120 segments | Références historiques maintenues ; entrées + sorties, parent/enfant ; réservations et usage incertain protégés |
| Réserve de restitution | 12 000 tokens nominale | Préserver la restitution finale ; conditions réelles d'admission à vérifier |

Constats sur main@3532536d : `text-read-window.ts` L7–92 fournit le fenêtrage/fit de la réponse ; `cognitive-policy.ts` L252–277, L452–463 et L594–650 initialise les compteurs communs et les tours SDK ; `nora-adapter.ts` L1230–1235 crée le budget mutable par génération, le partage avec les lecteurs et missions selon leur exposition, et calcule les caractères consommés par différence avec le plafond initial (L2209–2254). Une remise à zéro ou une simple augmentation de remainingChars fausserait cette mesure. L1729–1846 fixe les tours, délai, signal et contrôle de propriété avant le Runner natif. Le délai et la taille de contexte fournisseur restent des frontières distinctes. `run-nora-cognitive-turn.ts` L2087–2138 impose continueWork=false ; `cognitive-conductor.ts` L570–631 ne relance pas l'investigation par défaut et conserve uniquement la possibilité d'une restitution après soft-stop réel. La délégation actuelle utilise des lecteurs partageant le budget parent : elle n'offre pas, en elle-même, une nouvelle enveloppe de caractères.

`cognitive-work.ts` L1256–1344 conserve les plafonds cumulés, la réserve et le seuil de réévaluation ; `provider-emission-frontier.ts` L1725–1790 contrôle l'émission avec consommations, réservations en cours, bornes input/output, usage incertain/partiel, concurrence et réserve. Le seuil 1M n'est pas une autorisation de dépasser 2M, ni un budget de caractères. Les valeurs sont des références de politique/défauts de configuration ; RECETTE et état local NON OBSERVÉS. Le soft-stop n'est pas en soi une garantie absolue de plafond fournisseur ; conserver la frontière d'émission et qualifier les cas réels. TEST_BOUNDARY et enveloppes de campagnes restent distincts et ne peuvent être contournés.

#### 5.2.2. Option privilégiée à qualifier : prolonger les lectures dans le Runner existant

1. Nora démarre avec l'enveloppe opérationnelle actuelle. Elle choisit les lectures et la profondeur utiles.
2. À l'approche ou à l'atteinte de la frontière de caractères, le lecteur signale explicitement la limite et la possibilité de reprendre la page sur la même identité, version/empreinte et offset. Si Nora dispose déjà des éléments nécessaires, elle produit le bilan sans demander de ressources supplémentaires.
3. Si des lectures complémentaires sont réellement utiles, Nora exprime une demande structurée de ressources de consultation supplémentaires (périmètre et quantité utile). Étudier en premier la réutilisation de la conduite et des mécanismes communs d'admission des ressources ; une petite extension du contrat d'outillage peut être nécessaire. Studio admet ou refuse en fonction des ressources réellement disponibles et des protections existantes, sans juger du bien-fondé métier de la lecture.
4. Si admis, prolonger l'enveloppe de consultation de façon bornée dans le même Runner tant que ses autres frontières le permettent. Préférer une allocation proportionnée au besoin, non une nouvelle tranche de 300k accordée automatiquement. La quantité maximale d'une extension, les conditions objectives de réadmission et leur articulation avec les compteurs existants restent à qualifier avant activation. Aucune augmentation automatique des plafonds d'appels, de tours, de temps, de tokens ou des droits.
5. Conserver les acquis et reprendre les lectures utiles. Nora conduit l'investigation et décide de sa suffisance ; Studio conserve la consommation cumulative, y compris les extensions et les missions, ainsi que l'identité des lectures. Une demande supplémentaire n'est pas une remise à zéro des compteurs. Le calcul actuel par différence avec le plafond initial doit être adapté si cette option est retenue.
6. Produire le bilan une seule fois après consolidation. À une limite réelle non franchissable, utiliser la réserve disponible pour une restitution honnête et préserver les acquis selon les mécanismes existants ; ne jamais présenter une investigation partielle comme complète.

Cette approche maintient la conduite intellectuelle dans le Runner natif. Elle est une préférence de conception, pas une capacité démontrée ni une obligation de créer un nouvel outil ou catalogue. Vérifier les primitives SDK effectivement installées, la disponibilité de ressources fiables pendant le Runner, la comptabilisation des caractères effectivement retournés (y compris index/métadonnées et enfants) et les contrôles d'émission avant implémentation.

#### 5.2.3. Repli si le Runner lui-même atteint une frontière réelle

L'extension de lecture ne résout pas un dépassement de contexte fournisseur, une limite de tours SDK ou un arrêt effectif du Runner. Étudier une reprise ciblée du même travail cognitif à partir des acquis durables, des sources/offsets et de l'objectif restant, sans nouveau message Pilote si les ressources et droits le permettent. Réutiliser le propriétaire D3, la persistance du travail, les contrôles d'émission et l'activité existante. Ne pas relancer systématiquement sur CONTINUE, sur un inventaire restant ou sur la découverte d'une source ; ne pas réactiver l'ancien conducteur multisegment. La décision du 04/12/2026 exclut les relances applicatives systématiques. Si une reprise native/ciblée nécessite une évolution structurante de cette décision ou de la politique des ressources, expliciter l'écart et soumettre l'arbitrage à Morris avant activation. Aucun redémarrage après STOP, annulation, perte de droits/propriété, limite globale réelle ou usage non réconcilié ; aucun contournement par délégation ou nouvel identifiant de travail.

**Simplicité et anti-boucle :** Nora décide de poursuivre en fonction de la valeur informative ; pas de score de progression calculé par Studio, pas d'objectif de consommation de toute l'enveloppe. Les protections portent sur la consommation réelle et réservée, les limites d'émission, les répétitions/rejeux techniques et l'absence de progression objective de lecture (ex. même page répétée sans avancée), sans interdire une relecture justifiée. Préserver une sortie et des acquis. Pas de nouveau worker, moteur de planification, budget par famille de document ni registre parallèle. Les garde-fous supplémentaires doivent répondre à un risque effectivement observé et rester proportionnés.

#### 5.2.4. Preuves à obtenir et limites du candidat

- Investigation ordinaire terminée sous 300k, sans extension artificielle.
- Investigation nécessitant réellement plus de 300k de lectures, reprise progressive sur sources/version exactes, consommation supérieure à 300k correctement mesurée au sein du même travail et bilan complet sans nouvelle sollicitation du Pilote. Distinguer une preuve déterministe du mécanisme et le comportement LIVE de Nora.
- Contrôles de budget/émission, réserve et droits maintenus, parent/enfant sans contournement ni double comptage, arrêt honnête à une vraie limite, absence de boucle sur refus ou page répétée ; TEST_BOUNDARY non étendu.
- Si un repli est nécessaire, reprise du même travail et conservation des acquis, pas de réinvestigation systématique ni double matérialisation du bilan ; non-régression des parcours N05/N06.

**Statut :** hypothèses techniques acceptées par Morris le 13/12/2026 pour la poursuite de la conception. L'orientation d'autonomie est acquise, mais le mécanisme de prolongation dans le Runner et le repli restent à qualifier. Les limites opérationnelles ne sont pas modifiées par ce document. Code lu, aucun test exécuté, aucun runtime observé, aucun GO de construction. Les lectures présentes ne suffisent pas à établir l'équivalence des protections ni la faisabilité complète du repli.

### 5.3. Production, matérialisation et persistance — architecture candidate

**Résultat technique attendu :** à la demande du Pilote, le tour conversationnel ordinaire de Nora produit le bilan de la tentative choisie, sans exiger une qualification métier préalable de Studio. Le bilan devient disponible après enregistrement réel et est accessible depuis Travail, Exécution et Résultats & preuves. Le même objet peut être retrouvé pour les travaux ultérieurs. Le contrat logique du §4.8 a été accepté par Morris ; les choix techniques ci-dessous restent candidats.

#### 5.3.1. Capitalisation vérifiée et frontière à corriger

| Mécanisme as-built (main@3532536d) | Réutilisation ou adaptation envisagée |
| --- | --- |
| `cursor-autonomous-restitution.ts` L1273–1324 : collecte, observations, dossier factuel ; verdict et qualificationId éventuellement repris d'une ligne historique, absents lorsqu'aucune qualification n'existe | KEEP collecte factuelle, identités, pièces et reprise. Aucun nouveau verdict avant bilan. |
| `cursor-contract-production-tool.ts` L128–154 : soumission typée, journal des arguments, aucune écriture à ce stade ; `conversation/service.ts` L2410–2525 : admission durable, contrôle de propriété, matérialisation, résultat réel ou échec | KEEP principe commun et protections utiles ; ADAPT pour une opération de production du bilan. Ne pas appeler le tool de contrat pour enregistrer un bilan ni reprendre son autorisation de dispatch. |
| `realization-analysis.ts` L662–752 : attachement à une qualification existante, snapshot, tentative, verrou et version de ligne ; L754–807 : lecture de continuité conditionnée aux identités et droits | ADAPT rattachement au bilan et à sa tentative, indépendant de tout jugement de Studio. KEEP protections contre écrasement, confusion de cible, accès indû ou perte d'une analyse existante, sous forme proportionnée. |
| `qualification/route.ts` GET et POST L268–650 ; `studio-qualification.ts` L661–794 : lecture, création/requalification et avis historique, sauvegarde des snapshots précédents | KEEP accès historique et faits ; inventorier les consommateurs avant de retirer la qualification métier de Studio du parcours nominal. La route POST historique ne doit pas servir de détour pour créer une qualification artificielle. |
| `realization-continuity-context.ts` L115–195 : rattachement au contrat exact, lecture d'analyse, contrôle de divergence et droits courants | ADAPT pour résoudre et lire le bilan exact, y compris ses compléments datés et les bilans antérieurs pertinents. Ne pas confondre évolution des observations et invalidation rétroactive de l'analyse datée. |
| `realization-discovery-tools.ts` L162–189 : liste des réalisations et lecture des pièces sdk/handoff/production ; `nora-adapter.ts` L1427–1525 : délégation ordinaire, sélection des lecteurs, outils de preuve attachés à la tentative | ADAPT accès au bilan, lecture progressive et portée complémentaire ; vérifier exposition effective dans les tours et missions de lecture. Les outils de production restent au propriétaire du travail, non aux spécialistes de lecture. |

#### 5.3.2. Chaîne cible proposée

1. Studio associe au tour la référence effective de la réalisation ciblée ; Nora peut la résoudre dans Travail si la demande n'est pas issue du suivi. L'ambiguïté sur la cible est distincte du choix autonome des sources complémentaires.
2. Nora enquête dans le parcours cognitif commun, avec les lecteurs et ressources autorisés. Elle produit les cinq contenus, les compléments utiles et les références du §4.8 au cours d'un même travail, éventuellement continué.
3. Une opération de production typée explicite transmet le bilan complet à Studio ; capitaliser sur les mécanismes de capture, d'admission et de matérialisation du tour. Ne pas extraire le contenu depuis le texte conversationnel. Cette opération est interne au produit : elle n'est ni un nouveau contrat Cursor, ni un HumanDecision, ni une autorisation d'effet externe. Le nom et le schéma exacts restent à concevoir.
4. Le propriétaire D8 enregistre le bilan rattaché à la tentative et à la version autorisée, avec l'identité/provenance du travail et les références pertinentes. La persistance n'exige aucun verdict Studio préalable. Les observations propriétaires sont associées, pas dupliquées systématiquement. La réponse de l'enregistrement permet de distinguer création réelle, rejeu déjà enregistré, conflit ou échec.
5. Le même bilan enregistré alimente le message de synthèse et les projections de consultation. Nora ne confirme pas une disponibilité non matérialisée. La consultation n'entraîne pas d'effet ni de réinvestigation. Navigation et reprise d'un tour en cours utilisent les mécanismes ordinaires existants.

**Invariant de simplicité :** une demande, un travail cognitif logique, une production canonique du bilan. Un tour peut comporter plusieurs générations/lectures ou une reprise, mais il n'y a pas une analyse par section, un moteur D8 autonome ni un appel supplémentaire obligatoire pour rédiger la synthèse. Aucune validation humaine supplémentaire avant enregistrement du bilan. Contrôles objectifs et protection de la propriété du tour proportionnés au risque ; ne pas recopier toutes les protections spécifiques au contrat d'exécution par inertie.

#### 5.3.3. Persistance — options et arbitrage restant

Le schéma existant `realizationQualifications` (`db/schema.ts` L1072–1100) possède une ligne unique par tentative, les liens projet/Pilote/tentative, le verdict et les rubriques historiques, un Markdown Nora, des limites, un historique et des dates. Le code historique stocke aussi une représentation structurée de l'avis dans limitsJson ; la lecture de continuité dépend de qualificationId et du snapshot. Ce stockage a déjà des consommateurs. Il ne faut ni créer un faux verdict pour satisfaire ses préconditions, ni supposer qu'il suffit d'y ajouter cinq champs sans impact.

| Option | Intérêt | Risque / condition |
| --- | --- | --- |
| Faire évoluer le stockage existant sous responsabilité D8 pour accueillir directement la production Nora | Réutilise les liens, l'historique et les lecteurs existants ; évite un registre supplémentaire | Découpler réellement la sémantique du verdict, l'identité et les écritures ; vérifier compatibilité des lignes historiques et consommateurs |
| Stockage canonique du bilan séparé du stockage historique, sous la même responsabilité D8 | Modèle plus clair si l'ancien stockage est structurellement inadaptable | Nouvelle persistance/migration, adaptation des consommateurs et risque de coexistence durable de deux sources ; justification et exit obligatoires |

**Orientation A retenue par Morris le 13/12/2026 :** faire évoluer la persistance existante en priorité. Ne pas imposer cette option si elle oblige à fabriquer une qualification artificielle ou à maintenir davantage de complexité que l'autre option ; dans ce cas, soumettre un nouvel arbitrage à Morris avant tout changement d'orientation. Le choix physique détaillé, la migration éventuelle et le retrait des écritures historiques exigent inventaire des consommateurs et impacts. L'accord sur l'orientation A n'est ni un GO de migration ni un GO de construction.

#### 5.3.4. Cycle de vie fonctionnel minimal proposé

- Avant demande : dossier factuel consultable, aucun bilan Nora inventé. Pendant le travail : activité réelle du tour, sans bilan publié prématurément. Après enregistrement : bilan consultable ; son appréciation peut être favorable, défavorable ou limitée, indépendamment de la réussite de l'enregistrement. En cas d'interruption ou d'échec : vérité de l'état et reprise proportionnée, sans fausse annonce.
- Une lecture ou une discussion ne crée pas une nouvelle version du bilan. Orientation Morris : un bilan par tentative, enrichissable de compléments utiles et rectifiable directement, sans V1/V2/V3 métier. Une nouvelle tentative ne remplace pas le bilan de l'ancienne. Principes d'enrichissement et de rectification confirmés au §5.3.5 ; modalités techniques à qualifier.
- Un rejeu technique de la même commande ne crée pas de doublon ; deux travaux concurrents ne doivent pas écraser silencieusement le résultat existant. Réutiliser les mécanismes de propriété, idempotence et persistance du tour, puis qualifier la frontière d'écriture D8. En cas d'échec après capture ou après écriture, retrouver l'effet réel et les acquis plutôt que lancer par défaut une seconde analyse.
- La lecture historique et les bilans antérieurs restent accessibles selon les droits ; une source devenue inaccessible ne doit pas être présentée comme fraîchement vérifiée. Aucune réécriture rétroactive, aucune substitution par une synthèse Studio. Les règles de droits dérivés et de complément doivent être vérifiées sur les consommateurs réels, sans nouveau moteur de gouvernance.

**Suite de conception :** compléter le graphe des consommateurs et l'impact physique, puis approfondir l'accès autonome aux sources et la continuation adaptative (§5.2), qui sont des prérequis fonctionnels du bilan. Les preuves attendues incluent l'enregistrement sans qualification préalable, la lecture du même bilan dans les surfaces et en conversation ultérieure, la conservation des compléments et rectifications avec provenance, l'absence de doublon et la protection des droits. Les lectures présentes sont ciblées ; état local/DB/runtime NON OBSERVÉ, tests NOT RUN. N07 reste READY FOR SCOPING / NOT OPENED ; le document candidat ne constitue pas un GO de construction.

#### 5.3.5. Compléments et rectification du bilan — principes confirmés

**Orientation exprimée par Morris le 13/12/2026 :** ne pas transposer au bilan le versionnement métier des contrats et documents. Le bilan décrit une réalisation passée et constitue une analyse datée. Préserver la continuité des éclaircissements et des nouvelles informations utiles issus des discussions ultérieures, plutôt que réécrire systématiquement l'analyse. La demande d'approfondissement, de clarification ou de rectification relève de Nora et du Pilote dans la conversation ordinaire.

**Arbitrage Morris du 13/12/2026 :** un bilan unique par tentative, enrichissable et rectifiable, sans versionnement métier. Distinguer (1) un complément rédactionnel daté qui enrichit les informations sans modifier l'appréciation ni la recommandation, (2) une rectification directe du bilan lorsque l'analyse ou sa conclusion est erronée, biaisée ou incomplète de manière significative, et (3) une explication conversationnelle sans apport durable. Nora peut ajouter un complément de sa propre initiative, proposer son ajout ou répondre à une demande du Pilote ; elle choisit cognitivement le comportement pertinent, Studio n'interprète pas les messages. Pas de confirmation systématique ni de bouton de révision. Aucune duplication intégrale du chat ni journal métier supplémentaire.

- Présentation proposée : section conditionnelle « Compléments au bilan », après Recommandation dans l'onglet Analyse Nora, séparateur fin, date, titre libre, contenu structuré libre et références pertinentes. Absente tant qu'aucun complément n'existe. Aucun quatrième onglet, aucune liste V1/V2/V3 ni taxonomie supplémentaire.
- Rectification : Nora modifie le contenu du bilan lui-même lorsque l'appréciation est fausse ou significativement biaisée ; elle réexamine les éléments nécessaires et rend cohérents synthèse, analyse, écarts, impacts et recommandation concernés. La lecture nominale présente le contenu corrigé, et non une ancienne conclusion fausse suivie d'un complément contradictoire. Conserver la trace proportionnée de la rectification, sa date, sa provenance, l'échange d'origine et le contenu antérieur nécessaire à l'intégrité de l'historique, sans V1/V2/V3 métier, ni réécriture silencieuse, ni jugement calculé par Studio. Modalités techniques à qualifier dans la persistance A.
- Le complément est rattaché au même bilan et à la même tentative, avec provenance, date, titre libre, résumé/contenu et référence directe à l'échange d'origine, en capitalisant sur le mécanisme de liens aux messages utilisé pour les sujets du Journal. La résolution et l'affichage réutilisent les identités de conversation existantes. Nora peut le retrouver en consultation ordinaire ; N08 doit exploiter le bilan avec ses compléments, et pas uniquement l'analyse initiale. Un nouvel acte de réalisation Cursor donne lieu à une tentative distincte et ne réécrit pas le bilan antérieur. Les éventuels acquis, décisions ou sujets ayant une portée projet suivent les mécanismes propriétaires existants si pertinents, pas une duplication automatique dans le Journal.
- Une écriture de complément ou une rectification utilise la même responsabilité D8 et les protections communes de persistance du tour ; aucune nouvelle famille de moteur ou de workflow de gouvernance. Idempotence : le rejeu de la même commande ne duplique pas le complément ; concurrence : ne pas écraser silencieusement une information enregistrée. Étudier une représentation minimale dans l'évolution A de la persistance, sans détour par la requalification Studio ni nouveau stockage par anticipation. L'identité et la révision technique d'une ligne, les dates et traces d'écriture restent distinctes d'un versionnement métier présenté au Pilote.

**Compatibilité normative à consolider :** D8 `conception-fonctionnelle/resultats-et-preuves.md` L156 (PF-PRV-28), L268 et L291 (PRV-INFO-09) exigent la conservation des conclusions antérieures et l'évolution du jugement courant sur preuve nouvelle. Une rectification du contenu courant avec conservation de la trace antérieure peut satisfaire ces finalités sans versions numérotées. La baseline ne change pas par cette proposition ; aligner ses formulations et les consommateurs au moment de la validation finale. Le code historique `attachValidatedRealizationAnalysis` L728–748 remplace le Markdown et l'avis sérialisé ; `historyJson` conserve des snapshots de qualification historiques, pas une capacité de complément Nora déjà démontrée. Ne pas assimiler cette structure à un append de compléments existant.

**Cas d'acceptation candidats :** explication simple sans écriture ; approfondissement utile enregistré et retrouvé dans le même bilan ; rectification fondée sur une erreur ou une preuve nouvelle mettant à jour les sections concernées et préservant la trace antérieure ; lecture des compléments par Nora lors d'un travail suivant ; rejeu sans doublon et absence de modification silencieuse. Le principe des compléments conditionnels, de leur initiative cognitive et de la rectification directe est confirmé par Morris ; les modalités techniques et la validation finale du dossier restent distinctes. Aucun changement de code, schéma, migration ou suppression d'historique n'est autorisé.

### 5.4. Accès autonome de Nora aux ressources du projet — cartographie ciblée et architecture candidate

**Résultat attendu :** à partir d'une demande de bilan, Nora utilise le parcours ordinaire de Travail et recherche, sélectionne, lit et confronte les sources utiles à sa propre investigation. Ni le Pilote ni Studio ne préparent un dossier cognitif exhaustif ou une liste de lectures imposées. Nora peut exploiter les travaux antérieurs et leurs compléments. Studio garantit l'accès réel dans les droits existants, sans élargissement de mandat, ni effet externe induit. L'autonomie concerne la sélection et la consultation des ressources autorisées, pas un droit universel d'accès. Le budget, les droits et la continuité restent des protections distinctes.

**Cartographie as-built sur main@3532536d (lecture statique, non preuve runtime) :**

| Ressource | Capacité existante observée dans le code | Écart / orientation |
| --- | --- | --- |
| Documents Nora, acquis, sujets, points ouverts, contradictions | `d4-read-tools.ts` L1450–1525 : recherche des ressources, lecture paginée de sujets (avec messages sources), lecture de révision documentaire ; portée préparation courante | KEEP. Vérifier exposition et pagination dans le travail de bilan. |
| Historique des échanges | `history-tools-sdk.ts` L64–112 : recherche et lecture par identité, budget partagé ; `conversation/service.ts` L1777–1830 : contexte récent et indication de l'historique non injecté | KEEP. Réutiliser les liens aux messages pour les compléments et rectifications. |
| Contrats courants et historiques | `contract-read-tools.ts` L176–306 : index avec includeHistorical et lecture par identité/version/empreinte, pages textuelles | KEEP. Contrat exact de la tentative cible, autres contrats utiles librement consultables dans les droits. |
| Réalisations et restitutions antérieures | `realization-discovery-tools.ts` L24–79 et L156–193 : index paginé de tentatives, lecture sdk/handoff/production | ADAPT : libérer le choix des sources complémentaires, ajouter les références de bilans et leur lecture sur le même parcours de découverte. |
| Pièces de la tentative cible | `d8-evidence-tools-sdk.ts` L46–104 : lecteurs de contrat autorisé, SDK, handoff, productions, métadonnées de preuve, etc. `nora-adapter.ts` L1500–1525 : rattachement au projectId et attemptId | KEEP lecteurs et protections. Ne pas exiger une qualification préalable pour lire les faits. Retirer la dépendance au verdict Studio pour le nouveau bilan, pas les preuves historiques utiles. |
| Bilans antérieurs, compléments et rectifications | `realization-continuity-context.ts` L150–203 : chargement contextuel de l'ancien avis, lié à une tentative et à qualificationId/snapshot ; l'index/lecteur de découverte ne propose que sdk/handoff/production | GAP : pas de lecteur général de bilan exposé dans cet inventaire. ADAPT l'index et le lecteur existants pour retrouver le bilan canonique, ses compléments et les références d'échanges, avec lecture progressive si nécessaire. |
| Git et sources techniques | `git-read-tools.ts` : sources projet, fichiers, refs, répertoires, commits, comparaisons, PR et statuts ; `cognitive-policy.ts` L506–538 : allowlist commune | KEEP et contrôler l'exposition effective ; respecter les droits D9, version exacte et pagination. Ne pas prétendre qu'un lecteur présent dans le code (ex. read_git_pdf) est nécessairement exposé. |
| Décisions, restrictions, méthode, trajectoire | `pilotage/nora-context.ts` L24–210 : projection D5/D6, restrictions actives, décisions applicables, trajectoire retenue, au plus 12 propositions, textes bornés (notamment 800 caractères) ; pas de lecteurs dédiés identifiés dans l'allowlist commune | PARTIEL : contexte initial existant, mais approfondissement autonome exhaustif non établi. Vérifier les lecteurs propriétaires existants et, uniquement si nécessaire, exposer des lectures ciblées d'une décision/trajectoire et de son historique. Pas de nouveau registre ni injection intégrale systématique. |
| Sources publiques externes | `nora-adapter.ts` L1312–1356 : frontier WEB conditionnée à la politique et aux autorisations ; requêtes et egress protégés | KEEP la frontière WEB existante ; Nora peut rechercher lorsque autorisé. Aucun élargissement automatique de publication, de connecteurs ou de transmission de données privées. |

**Trois adaptations prioritaires :**

1. Séparer cible et sources : `realization-discovery-tools.ts` L164 contient l'instruction « When several attempts exist, do not pick one: read only an attempt id the pilot named » ; L64–67 restitue une consigne comparable dans l'index. Une pluralité de réalisations n'est pas une ambiguïté métier en soi. Nora peut identifier la cible grâce à la demande, au contexte et aux identités disponibles ; si plusieurs cibles restent réellement plausibles, demander la clarification nécessaire. Pour les sources complémentaires, elle choisit librement les tentatives pertinentes et leurs productions. Préserver la résolution des identités et les contrôles de périmètre et droits. Enrichir les métadonnées de découverte seulement si elles sont insuffisantes pour une identification sémantique fiable, via les propriétaires existants.
2. Rendre consultable le patrimoine durable : faire évoluer les lecteurs de réalisation existants pour inclure bilan et compléments, avec contenu et références de la version courante, provenance et trace de rectification lorsque utile. Réutiliser la lecture de messages sources. Pour les décisions et la trajectoire, compléter uniquement l'accès qui manque effectivement après inventaire des services D5/D6 ; maintenir la distinction retenu/proposé, historique/courant et restriction effective. Ne pas créer un moteur de recherche universel, une mémoire parallèle ni transformer le Journal en entrepôt de tous les bilans.
3. Vérifier les moyens réellement disponibles pendant l'investigation et sa continuation : `nora-adapter.ts` L1295–1525 admet D4, historique, Git, contrats, découverte et WEB selon portée et drapeaux. Les lecteurs D8 attachés à la cible sont ajoutés après la constitution de readTools pour les missions indépendantes (L1427–1525). Les missions peuvent déjà recevoir les lecteurs de découverte selon le chemin ; l'accès direct D8 de ces missions n'est pas établi par cette liste. `continuationReadOnly` et `finalizationOnly` restreignent différents outils. Ne pas confondre continuation d'investigation et phase de restitution finale après persistance : la première doit disposer des lectures utiles admises, la seconde doit conserver les restrictions nécessaires à l'absence de nouveaux effets. Ne pas créer de mode cognitif D8 ni étendre les droits des spécialistes au-delà de la lecture autorisée. Préserver la délégation native bornée reçue en N05.

**Ressources et traçabilité :** `tool-source-journal.ts` L24–190 conserve des références, couvertures, notes et compteurs ; réutiliser cette provenance plutôt que construire une journalisation propre au bilan. `realization-discovery-tools.ts` L123–144 crée une enveloppe locale de 4 appels à chaque lecture et répercute les caractères partagés, sans répercuter ce compteur d'appels ; son index ne reçoit pas de budget dans la fonction de liste. `contract-read-tools.ts` L180–195 et L294–306 présente une distinction similaire entre index et débit de caractères pour lecture. Ces constats imposent de vérifier la comptabilisation effective de toutes les nouvelles lectures et métadonnées et du parent/enfant, pas de réintroduire des seuils arbitraires. La continuation adaptative au-delà de 300k reste le sujet du §5.2 à approfondir. Ne pas accroître le budget ni réinitialiser une consommation pour masquer une dérive.

**Preuves candidates :** un bilan de réalisation explicitement sélectionnée qui retrouve, sans identifiant fourni par le Pilote, un ancien contrat, un bilan/complément et leurs échanges pertinents ; une lecture ciblée de décision/trajectoire quand le contexte initial est insuffisant ; consultation de plusieurs restitutions Git avec références et provenance ; vérification d'accès refusé réellement respecté ; preuve de disponibilité des lecteurs dans le parcours normal et, si mobilisée, une mission de lecture ; non-régression des autres parcours. Ne pas imposer à Nora de lire toutes ces familles dans chaque bilan : les scénarios de preuve évaluent les capacités, pas un plan cognitif obligatoire.

**Arbitrage Morris du 13/12/2026 :** les adaptations d'accès autonome sont acceptées pour la poursuite de la conception. La consultation approfondie des décisions est essentielle et IN ; l'approfondissement de la trajectoire est à retenir seulement si sa mise en œuvre reste simple et proportionnée, sinon conserver le contexte existant et expliciter la limite. Appliquer le fenêtrage textuel commun nominal/max 64k, la lecture progressive sur la même identité/version/empreinte et le budget partagé à tout nouveau lecteur textuel concerné (notamment bilan, compléments, décisions et trajectoire si retenue). Respecter les distinctions de la décision du 12/12 : index/métadonnées, PDF/binaire et budgets de contexte ne sont pas assimilés à des fenêtres textuelles. Aucun nouvel accès hors périmètre ni politique spécifique au bilan.

**Statut :** orientation fonctionnelle confirmée, cartographie statique ciblée. État local, DB, configuration RECETTE et expositions runtime NON OBSERVÉS ; tests NOT RUN. Les consommateurs, les lecteurs propriétaires D5/D6 et les chemins de continuation restent à vérifier avant construction. Aucun nouveau outil générique, changement de droits, budget, migration ou suppression n'est autorisé par cette section.

## 6. Consolidation technique, construction et qualification — proposition soumise à validation finale

Les orientations des §§2–5 ont été discutées avec Morris. Le 13/12/2026, Morris accepte les hypothèses de continuation du §5.2 et demande de traiter ensemble consolidation technique et stratégie de construction/qualification, puis une seule mise à jour documentaire. La présente consolidation ne constitue pas un GO de construction, une validation de schéma, un mandat de push projet ni une clôture de N07. Les principes acceptés restent distincts des détails candidats et des preuves non acquises.

### 6.1. Architecture intégrée et responsabilité propriétaire

Pilote : demande explicite (suivi ou message naturel) → D3 : investigation autonome dans Travail, accès aux ressources autorisées, continuation adaptative si nécessaire, consolidation des lectures et production structurée → D8 : matérialisation du bilan unique rattaché à la tentative et au contrat exact autorisé → Travail : annonce courte après enregistrement et accès au bilan ; Exécution : état et accès ; Résultats & preuves : présentation complète selon §§4.1–4.7. D8 conserve également les compléments et rectifications ; D3 les retrouve dans les travaux ultérieurs. D4, D5, D6, D7 et D9 restent propriétaires de leurs données et autorités. Le bilan ne crée ni décision humaine, ni autorisation d'exécution ou publication, ni nouvelle réalisation, ni gate. N08 exploite ensuite la capacité ; sa construction métier est OUT.

| Orientation | Capacité / zone | Frontière |
| --- | --- | --- |
| KEEP | Conversation, Runner natif, délégation bornée, persistance du travail et acquis, droits, admission et réserve de restitution | Un seul travail cognitif logique ; pas d'orchestrateur concurrent ; spécialistes en lecture seule |
| KEEP | Collecte factuelle SDK/handoff/productions, identités et intégrité, lecteurs D4/Git/contrats/historique, navigation et arborescence existantes | Les restitutions demeurent distinctes, les faits ne dépendent pas de la conformité, préserver N05–N06 |
| ADAPT | Découverte, lectures D8, accès aux décisions et bilans/compléments, trajectoire conditionnelle | Identité exacte de la cible, autonomie des sources complémentaires ; 64k nominal/max et pagination des textes, droits inchangés |
| ADAPT | Conduite et admission des ressources | 300k initial, prolongation proportionnée dans le Runner à qualifier, repli ciblé si nécessaire ; comptabilisation cumulative sans reset ni hausse implicite d'autres limites |
| ADAPT | Production typée et matérialisation, persistance et lecteurs D8, projections et continuité | Option A en priorité ; bilan indépendant du verdict ; compatibilité historique, références et liens aux échanges, identité stable ; pas de versionnement métier |
| ADAPT | Collecte du handoff et surfaces Travail/Exécution/Résultats & preuves | Retirer le contrôle artificiel des 18 titres ; conserver intégrité/corrélation/droits et absence honnête ; demande et accès au bilan, même objet, trois onglets, évolution ciblée du panneau droit ; visionneuse existante si réutilisable |
| CREATE (capacités, non nouveaux services imposés) | Production explicite et enregistrement du bilan, compléments et rectification, lectures manquantes, prolongation des ressources | Ajouter le minimum aux services propriétaires ; aucun nouveau registre, moteur, table ou format physique décidé par anticipation |
| RETIRE du nominal | Verdict métier Studio, ancien chemin d8-nora après qualification, dépendance à qualificationId pour nouveau bilan, exigences d'intitulés et manifeste, cartes/rubriques artificielles, onglet Écarts séparé et actions de qualification historiques | Vérifier les consommateurs et préserver les faits, anciens avis, droits et protections. Pas de suppression aveugle ni réécriture rétroactive ; préciser exit et compatibilité |

### 6.2. Blast radius, dépendances inverses et dettes

| Zone | Impact prévisionnel | Invariants / sortie |
| --- | --- | --- |
| D3 / conversation | Fort : outils, ressources, activité, production, reprise | Travail commun, aucune relance de convenance ni double effet ; vérité de l'enregistrement ; maîtrise cumulative parent/enfant |
| D4 / connaissance et historique | Faible à modéré | Réutilisation des liens aux échanges, pas de duplication automatique du bilan dans Journal |
| D5 / trajectoire | Faible et conditionnel | Lecture approfondie si simple ; sinon contexte actuel, limite déclarée |
| D6 / décisions | Modéré | Lecture autonome indispensable, sans création d'autorité ni décision automatique |
| D7 / réalisation et collecte | Modéré | Demande liée à la tentative, état réel, retrait du contrôle de forme artificiel ; contrat autorisé, SDK, handoff, productions et absence de redispatch préservés |
| D8 / résultats et preuves | Fort | Enregistrement et lecture sans qualification métier préalable ; complément/rectification ; préservation des sources et avis historiques ; même bilan dans toutes les surfaces |
| D9 / Git | Faible en principe | Lectures autorisées et références exactes ; aucun effet externe supplémentaire |
| API, UX, DB, sécurité, CI | À préciser après inventaire local | Panneau droit et parcours ciblés ; API et consommateurs historiques, migration éventuelle, intégrité, isolation, droits dérivés, compatibilité, tests et preuve navigateur |

**Dépendances inverses à établir avant modification :** `realizationQualifications` (schéma, lecteurs/écritures historiques, API, requalification, tests), `realization-analysis.ts`, `studio-qualification.ts`, `cursor-qualify.ts`, `d8-cognitive-criterion-eval.ts`, `cursor-autonomous-restitution.ts`, `realization-continuity-context.ts`, `qualification/route.ts`, `RealizationBilan.tsx`, `CursorRealizationSurface.tsx`, `RealizationFollowup.tsx`, page projet, attachements conversationnels et contrôles de droits. Lectures statiques ciblées : les fonctions de matérialisation historiques exigent qualificationId, le schéma a une ligne unique par tentative, la projection ouvre une qualification en attente et les anciens chemins explicites de qualification restent présents. La recherche de symboles via GitHub n'a pas retourné de résultats exploitables ; ce n'est pas une preuve d'absence de consommateurs. Cursor devra établir le graphe réel par inspection locale et recherche des imports/appels avant de retirer ou d'adapter les chemins. La cartographie n'est pas exhaustive.

**Préconditions techniques du futur mandat :** inspection repo/ref/base/HEAD et état local, données et environnement réellement utilisés, dépendances SDK installées (package.json déclare @openai/agents ^0.21.0, version effective à vérifier), lecteurs propriétaires D5/D6, frontières de continuation, contrat des cinq contenus et compléments, identité/provenance, erreurs, concurrence/reprise/idempotence, droits et stratégie de stockage A. Si l'option A exige un changement de schéma ou une migration non couverte, un contournement de qualification ou une complexité disproportionnée, qualifier l'impact et soumettre le choix à Morris avant exécution. Même STOP pour une évolution structurante des ressources, de l'autorité, des garanties ou du repli cognitif. Les choix ordinaires réversibles conformes au mandat relèvent de Cursor ; ne pas créer un gate de conception pour chaque détail. Pas de nouveau POC, worker, abstraction gratuite, second registre ou mode D8.

**Réserves de réception N05–N06 (registre §12) :**

| Réserve | Traitement dans N07 / exit |
| --- | --- |
| Contrôle formel du handoff (RT02) | IN : dissocier identité/intégrité/disponibilité et appréciation du contenu ; ne plus classer incomplet pour seuls titres/manifeste manquants. Vérifier les cas valides et incohérents, conserver l'historique. |
| 24-R3 post-persistance | IN pour la production du bilan : annonce et accès fidèles à l'enregistrement effectif, reprise sans doublon ; preuve usage naturel. Les autres chemins ne sont pas déclarés corrigés. |
| S1-OBS-01 / S4-ARB-01 restrictions contradictoires | Traiter dans N07 si impact concret sur l'analyse ou la restitution, sinon conserver la réserve pour N08 ; pas de nouveau moteur Git ni dispatch. |
| LECT-01 à 04 | IN pour les lecteurs concernés et la continuation utile : pagination, budget et preuve LIVE ciblée, pas de 250k ni refonte. |
| S4-OBS-02/03 fraîcheur/progressivité, observabilité/FinOps | Différé sauf blocage direct du parcours ; maintenir états vrais et compteurs indispensables, pas de chantier transverse. |
| CA07/S6 STOP Cursor LIVE | Réserve maintenue, NOT RUN ; ne pas forcer une exécution réelle pour la solder. STOP applicable préservé. |
| TypeScript global | Identifier le différentiel baseline/candidat et impact CI ; ne pas contourner CI ni élargir sans nécessité. |
| Autres réserves N05/N06 | Restent traçables avec leur propriétaire et exit existants ; aucune clôture implicite, pas de hardening général. |

### 6.3. Stratégie de construction : un macro-lot N07 intégré

**Résultat du lot :** le Pilote demande et consulte un bilan réellement produit par Nora, Nora peut l'enrichir/rectifier et le remobiliser dans le projet. Quatre ensembles internes, pas quatre cycles, pas de micro-cycle documentaire entre eux. Profil Critical proposé, justifié par cognition, ressources, DB, droits, consommateurs et compatibilité ; routage définitif à qualifier sous SFIA v2.6 avant mandat.

| Ensemble | Travaux intégrés | Dépendance et preuve locale attendue |
| --- | --- | --- |
| Autonomie cognitive et ressources | Lectures manquantes, décisions, bilans/compléments, trajectoire conditionnelle, sélection autonome, fenêtres et continuation | Vérifier exposition réelle et protections, tests de lecture et consommation ; ne pas rendre l'accès au bilan dépendant d'un ancien verdict |
| Production et persistance | Contrat logique §4.8, matérialisation dans le parcours normal, évolution A, identité/historique/compléments/rectification, lecteurs D8, simplification formelle du handoff | Contrat du bilan et frontière de persistance établis ; tests PostgreSQL, idempotence, reprise, droits et données historiques |
| Parcours utilisateur | Déclenchement depuis suivi et message naturel, activité commune, synthèse après persistance, lecture du même bilan, panneau droit trois onglets selon §4.7, accès et discussion | Intégration des deux ensembles ; aucun nouveau fil, aucun clic de validation imposé, pas de refonte globale ; navigateur |
| Intégration et qualification | Convergence code/tests/docs, régressions, preuve intégrée, candidat DEV exact, revue complète | Intégrateur unique ; tests des interfaces et end-to-end, documentation synchronisée, Review Pack et handoff |

Les travaux indépendants peuvent être parallélisés après clarification des interfaces et maîtrise des fichiers ; ne pas paralléliser des modifications concurrentes de la conduite, de la persistance ou de leurs contrats. Un seul intégrateur assemble et teste le tout. Le découpage est une organisation de construction, non quatre gates Morris. Si une frontière réelle oblige à scinder le cycle (risque, dépendance, arbitrage structurant), expliciter la cause et demander le mandat approprié plutôt que fractionner par principe.

**OUT explicite :** N08 métier (nouvelle intervention, arbitrage de priorité, nouveau contrat ou dispatch), nouvelle exécution Cursor pour produire des preuves déjà disponibles, refonte des contrats et autorisations, nouvelle gouvernance, migration de stockage non autorisée, refonte UX globale/Figma, FinOps/observabilité générale, réécriture historique, hausse non arbitrée des ressources, clôture ML5/R5/R6 et adoption.

### 6.4. Stratégie de qualification et preuves

Partir du dossier de qualification intégrée N07/E2E06 (L528) et N08 (L529) ; adapter les anciens oracles qui imposaient une qualification Studio préalable ou un acte humain de réception obligatoire. Conserver la confrontation au contrat, les trois restitutions distinctes, l'origine des faits et l'autorité du Pilote. Aucun nouveau workflow de décision par le bilan.

**Supports privilégiés :** réutiliser Procura S4 (handoff @af5c4879e98fe4cc10f6536c56a1da9e3e6094e9, analyse statique sans production métier) et S5 (@900750a8175a703578b1013754236b80039f26ac, APPROVAL-REFUSAL-DESIGN.md et handoff, sans test/build déclaré). Lien de S5 à S4 vérifié dans le handoff Git. Préconditions : existence et identités réelles en Studio, contrat autorisé exact, droits, disponibilité SDK/handoff/productions à vérifier ; ne pas réexécuter Cursor ni altérer les données historiques pour fabriquer la preuve. Les rapports SDK originaux n'ont pas été relus directement par ChatGPT ; leur consultation réelle fait partie de la qualification.

| Scénario fonctionnel proposé | Oracle |
| --- | --- |
| Déclenchement S4 depuis suivi | Demande explicite rattachée à la bonne tentative, tour normal, analyse autonome et bilan durable sans qualification préalable ; absence de livrable métier et de tests traitée selon le contrat, pas comme échec automatique |
| Bilan S5 par demande naturelle | Cible résolue sans identifiant fourni, comparaison contrat/résultat, sources antérieures et décisions pertinentes accessibles, distinctions déclaration/observation/preuve ; pas d'effet externe |
| Consultation et navigation | Continuité réelle du même travail quand le Pilote change de surface, annonce courte après écriture réelle, bilan exact et trois onglets conformes à la référence, liens et droits, lecture seule et pas de qualification automatique |
| Complément utile | Ajout autonome ou demandé, date/contenu/référence échange ; consultation et lecture ultérieure sans duplication du chat ni nouvelle version métier |
| Rectification | Si erreur réelle significative, correction cohérente des sections, trace historique préservée ; si non applicable en LIVE Procura, exercer en test contrôlé et déclarer la limite, ne pas inventer une erreur |
| Continuité | Retrouver le bilan et compléments, l'échange source et les décisions dans un travail suivant ; pas de nouvelle décision, version de contrat ou réalisation déclenchée pour les besoins de ce test |

**Continuation adaptative :** établir un cas ordinaire qui termine sous 300k sans prolongation et un cas réellement justifié dépassant 300k, avec reprises progressives, conservation des acquis, consommation cumulative correctement mesurée, absence de sollicitation artificielle du Pilote, bilan complet et respect des protections. Si aucune investigation naturelle pertinente ne justifie le dépassement sur les sources disponibles, prévoir un scénario ciblé et contrôlé, sans construire un projet fictif complet ; distinguer la preuve du mécanisme de la mobilisation LIVE et déclarer NOT RUN si non exercé. Éprouver refus de ressources, limite réelle, droits, réserve, concurrence parent/enfant, reprise et absence de boucle. Aucune dépense LIVE, changement de modèle, politique ou limite globale présumé autorisé.

**Niveaux de preuve distincts :**
- Unitaire : contrat d'information, fenêtres textuelles et pagination, composition des faits, admission et refus, provenance.
- Intégré PostgreSQL : création sans verdict, historique compatible, compléments/rectifications, mêmes références, concurrence/rejeu, reprise après échec, droits actuels et isolation, consommation et frontière d'émission. Cas absent/inaccessible et incohérent du handoff distinct de simple différence de forme.
- Navigateur : parcours demande/activité/navigation/retour, trois onglets et rendu continu, accès contrat et preuves, complément, état absent/en cours/disponible, consultation et discussion. Capture runtime au candidat réellement servi, pas seulement la référence HTML.
- Nora LIVE : autonomie, qualité de l'analyse, choix des sources et continuité, consommation effectivement observée ; Git REAL pour les références réellement lues. L'absence de nouveau dispatch est vérifiée. Aucune équivalence déterministe/LIVE. Une mission déléguée n'est pas imposée à chaque bilan ; démontrer accès et protection si mobilisée.
- Non-régression : autres parcours conversationnels et N05–N06 (contrats exacts, préparation/autorisation, restitution, droits, lecture progressive, continuité et non-dispatch) au périmètre impacté. Pas de reprise intégrale N01–N06 par défaut.

**Capitalisation des tests existants :** le tree Git contient notamment `web/tests/unit/{text-read-window,contract-read-tools,realization-dossier,realization-analysis-bilan,realization-followup,realization-presentation,ml5-c4-restitution-format,ml5-c12-d8-evidence-read,ml5-cognitive-envelope-and-continuity,ml5-provider-emission-frontier,cognitive-mission}.test.ts`, les intégrations PG `ml5-c13-d8-evidence-confine`, `ml5-c15-cognitive-work`, `ml5-c21-autonomous-restitution`, `ml5-c22-restitution-cas`, `ml5-c4-triple-restitution`, `studio-qualification-rights`, `studio-realization-analysis-finalization`, `realization-continuity-corrective`, `integrated-parallel-cognitive-qualification`, et `tests/qualify/c24-director-two-realizations.spec.ts`. Inventaire indicatif, pas déclaration de couverture ; examiner leurs oracles, adapter les tests historiques incompatibles avec la cible en conservant les garanties utiles. Réutiliser scripts web/package.json et CI existants selon leur périmètre ; tests, build et diagnostics différentiels rapportés avec commandes, résultats et limites. Aucun test exécuté dans cette conception.

### 6.5. Contrat d'acceptation candidat, gates et sortie

La réception N07 est soumise à Morris sur preuves :
1. Bilan complet produit et enregistré sans qualification métier Studio préalable ; un seul bilan par tentative, même objet consultable et réponse fidèle à l'effet réel.
2. Accès autonome aux ressources pertinentes, décisions et bilans/compléments ; pagination commune ; trajectoire approfondie conditionnée à la simplicité.
3. Continuation au-delà de l'enveloppe initiale réellement utilisable et maîtrisée, sans nouveau moteur, réinitialisation artificielle ou hausse implicite des plafonds. Vérifier faisabilité et protections ; toute limite ou preuve manquante est déclarée, pas transformée en réussite.
4. Parcours Travail/Exécution/Résultats & preuves lisible et fidèle au wireframe de référence ; aucun workflow de réception supplémentaire ; preuve navigateur.
5. Compléments durables, rectification cohérente du même bilan et trace de provenance, retrouvables dans le travail suivant ; droits et non-régression établis au périmètre concerné.
6. Maintien des acquis N05–N06, traitement ciblé des réserves IN, exit explicites des dettes restantes, code et docs synchronisés ; distinction IMPLEMENTED / COVERAGE VERIFIED / BEHAVIOR PROVEN. Pas de ADOPTED anticipé.

Une réception avec réserves est possible sous arbitrage Morris si les limites sont explicites, n'empêchent pas le résultat utilisateur nominal et ont un propriétaire et un exit ; une incapacité à produire/persister le bilan ou une atteinte réelle aux droits, à la maîtrise des ressources ou à la vérité des effets ne doit pas être masquée par un verdict favorable. Le périmètre N08 reste la capacité suivante, sans l'implémenter au titre du présent lot.

**Gates engineering proposés :** validation finale du dossier complet par Morris → qualification SFIA v2.6 depuis Git (routing guide et template applicables, branche/HEAD/base, profil, chemins, mandat explicite, ressources et STOP) → construction intégrée DEV sous contrat distinct → publication source candidate et Review Pack FULL engineering / handoff required publish-in-cycle sous mandats applicables → revue ChatGPT sur code réel et preuves, réception DEV → GO distinct de livraison RECETTE et qualification naturelle par Morris → réception N07 → intégration Git sous autorisations PR/CI/merge et contrôle post-merge → décision de reprise N08. Ordre opérationnel des gates à confirmer dans le contrat SFIA ; aucune promotion ou publication de code autorisée par le présent document. RECETTE existante et données protégées avant GO. Pas de nouvelle infrastructure de campagne au runtime. Aucun gate humain entre les ensembles sauf blocage/arbitrage structurant. Le handoff engineering SFIA reste distinct du Review Handoff métier Cursor, mono-fichier sur `sfia/review-handoff`, commit/push FF/SHA/relecture selon le template, et publisher canonique si applicable.

**État du pré-check :** Git main et branche documentaire observés ; décisions et sources ciblées relues, Roadmap N07 READY FOR SCOPING / NOT OPENED ; N08 NOT RUN ; N05–N06 reçus avec réserves et intégrés. État local, index, runtime, DB, paramètres et droits effectifs NON OBSERVÉS. Recherche inverse distante non exhaustive. La conception consolidée est DOCUMENTED — CANDIDATE ; la qualification de construction reste à compléter, notamment le graphe des consommateurs, le choix physique A, les primitives SDK et l'admission de continuation. STUDIO NEXT WORK NOT QUALIFIED — CONTEXT MISSING pour l'exécution technique à ce stade. Aucun prompt Cursor généré. Aucun GO, test, modification de baseline, PR, merge, déploiement ou adoption.

## 7. Registre de maturation

| Sujet | État au 13/12/2026 | Suite |
| --- | --- | --- |
| Fondements et Chat First | Principes confirmés par Morris en conversation | Compléter les mécanismes et invariants techniques, sans rouvrir gratuitement les principes |
| Autonomie et accès aux sources | Adaptations acceptées par Morris §5.4 ; décisions essentielles, trajectoire conditionnelle ; politique commune 64k | Vérifier les lecteurs propriétaires, accès bilan/compléments et admission effective |
| Continuation adaptative au-delà de 300k | Hypothèses §5.2 acceptées par Morris pour la conception : prolongation Runner prioritaire, repli ciblé | Vérifier faisabilité, comptabilité, frontières et équivalence des protections ; arbitrage Morris si changement structurant |
| Contrat fonctionnel du bilan | Principes, UX et contrat logique §4.8 acceptés par Morris ; dossier complet non validé | Concrétiser la transmission et les projections dans l'architecture technique |
| Restitution au Pilote | Organisation UX confirmée ; référence visuelle HTML autonome intégrée au §4.7, sans Figma ; évolution ciblée du panneau droit | Correspondance des informations et qualification technique de la visionneuse ; affiner le rendu en construction |
| Architecture technique détaillée | v0.12 — consolidation KEEP/ADAPT/CREATE/RETIRE, impacts et dépendances §6 ; choix physique détaillé A et faisabilité de continuation à qualifier | Vérification locale et qualification technique avant modification ; arbitrages structurants si nécessaires |
| Construction et qualification | Proposition consolidée : un macro-lot, quatre ensembles internes, profil Critical proposé, preuves Procura et continuation ciblée | Validation finale Morris ; qualification SFIA et mandat distinct |
| Validation finale | NON PRONONCÉE — dossier de conception consolidé soumis à revue | Morris, puis qualification de construction et GO distinct |

## 8. Sources Git et limites de lecture

Toutes les références ci-dessous se rapportent à `main@3532536d2a224611e99ea77f83d17d3880c1f7ca`, sous `projects/sfia-studio-next/`. Les constats sont fondés sur des lectures ciblées du code et des documents lors de la reprise et du brainstorming ; il ne s'agit pas d'une revue exhaustive R4, UX, tests ou consommateurs.

- `governance/SEF.md` (§4, §10), `governance/roadmap.md`, `governance/product-naming-conventions.md`.
- `governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md`, `2026-12-05-exclusivite-cognitive-nora.md`, `2026-12-08-delegation-cognitive-parallele.md`, `2026-12-09-reception-delegation-parallele-sortie-n05.md`, `2026-12-12-restitutions-obligatoires-et-lecture-progressive.md`.
- `conception-fonctionnelle/resultats-et-preuves.md` (précision de portée du 12/12) ; `architecture-technique/conducteur-cognitif-et-production-nora.md`, `architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md`.
- `construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md`, `registre-anomalies-simplification-realisation.md` (§12), `suivi-macro-lot.md` (§§39–41).
- `validation-qualite/qualification-integree/dossier-qualification-integree.md` (N07/N08 et réception N05–N06).
- `web/src/domains/conversation/`, `web/src/domains/proofs/`, `web/src/domains/execution/`, `web/src/components/figma/`, `web/src/db/schema.ts`, page projet et route qualification : sources ciblées identifiées au §5.

Le code, les paramètres runtime, les droits et la preuve de continuation au-delà du budget initial devront être vérifiés au moment de la qualification de construction. Les orientations du présent dossier ne constituent pas une preuve de comportement.
