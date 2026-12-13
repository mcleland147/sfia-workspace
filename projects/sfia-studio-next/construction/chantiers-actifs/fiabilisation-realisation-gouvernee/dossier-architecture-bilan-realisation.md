# SFIA Studio Next — Dossier d’architecture fonctionnelle et technique du bilan de réalisation

| Champ | Valeur |
| --- | --- |
| Version | v0.5 — dossier de travail candidat, 13/12/2026 |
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

Le besoin de continuation au-delà de l'enveloppe locale est confirmé comme orientation ; **aucun mécanisme technique, hausse de plafond global, nouvelle politique de ressources ou autorisation de dépense supplémentaire n'est validé** par ce dossier.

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
- Le bilan est rattaché à la réalisation et au contrat exact autorisé. Les autres réalisations et bilans sont des sources, pas des résultats implicitement requalifiés. L'historique et la provenance sont conservés sans choix prématuré de stockage ou de versionnement. La simple discussion ne modifie pas silencieusement le bilan ; une demande de révision est possible et ses modalités restent à instruire.
- Un bilan défavorable ou limité peut être correctement produit. Le bilan ne crée aucune acceptation, aucun gate de réception ni obligation de continuer sur le sujet. Le Pilote peut ignorer la recommandation et aborder immédiatement un autre sujet. Si un acte ultérieur requiert une autorisation existante, elle s'applique à cet acte, non à la consultation du bilan.
- Nora ne confirme l'enregistrement que lorsque Studio a effectivement matérialisé le résultat. En cas d'échec, présenter la réalité, préserver les acquis selon les mécanismes existants et permettre une reprise proportionnée. Pas de second moteur.

**À approfondir :** contenu libre de Nora et niveau minimal de structuration pour le bilan, articulation de la recommandation entre bilan et message court, consultation dans la visionneuse existante, modalités de révision, références exactes et présentation dans les surfaces. Aucune structure physique, taxonomie obligatoire, politique d'autorité, migration ou suppression n'est arrêtée. Le contrat fonctionnel reste candidat en attente de discussion et de validation finale.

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
3. Métadonnées techniques d'enregistrement et de provenance : identité effective, corrélation du travail et du bilan, source/versions, auteur/provenance réelle, date, éventuelle révision et confirmation d'enregistrement. Studio les établit ou les conserve à partir des mécanismes existants ; aucune valeur métier de validation n'en découle.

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

**Conséquence pour N08 :** l'analyse, ses acquis, ses réserves, ses sources et sa recommandation doivent être retrouvables par Nora dans les travaux suivants, sans extraction automatique de tâches ni nouvelle gouvernance. La consultation d'un bilan et la demande de révision restent distinctes. Les faits et appréciations historiques ne sont pas réécrits rétroactivement.

**Complément v0.5 :** la présentation à trois onglets et les quatre sections de l'analyse sont confirmées au §4. La synthèse courte reste distincte en tête. La recommandation est dans le bilan, éventuellement résumée en conversation. La transmission des sections, leurs données et références, la révision et la persistance restent à instruire sur les mécanismes existants. Aucun choix d'architecture technique ni nouveau stockage autorisé.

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

Le wireframe interactif présenté à Morris le 13/12/2026 a utilisé les réalisations historiques Procura S4/S5 (§3.3) et un exemple de revue engineering : [Review Pack N05–N06](https://github.com/mcleland147/sfia-workspace/blob/6aa350e9e3f69ff6d206cbc5a43184dd7e325634/sfia-review-handoff/latest-chatgpt-review.md). Les appréciations de démonstration étaient illustratives, pas des bilans N07 produits. Le sélecteur de projet et le raccourci Voir les restitutions sont explicitement rejetés pour le produit. Les captures existantes et le code `RealizationBilan.tsx` constituent le point de départ de l'adaptation, non le contrat visuel cible. Aucun fichier Figma ou prototype source n'est publié par cette mise à jour ; le présent §4 décrit les éléments approuvés de manière autonome.

La prochaine étape consiste à établir la correspondance des informations avec ces trois onglets et quatre sections, en distinguant données déjà détenues, contenu libre produit par Nora et références nécessaires. Définir ensuite la transmission, la persistance et les projections sur les mécanismes existants ; ne pas confondre structure de présentation et schéma physique. La taxonomie d'avis, la représentation éventuelle des écarts en données, les modalités de révision et les protections techniques restent à instruire, seulement selon les usages réels. Pas de nouveau gate ou moteur.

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

### 5.2. Évaluation de la continuation — points ouverts prioritaires

1. Localiser la frontière effective d'épuisement des caractères et les signaux transmis à Nora ; distinguer lecture tronquée, budget local, contexte fournisseur et limite globale réelle.
2. Cartographier les mécanismes existants de conduite native, délégation, acquis, réservation et réconciliation d'usage, reprise après frontière et préservation de la réserve de restitution. Identifier ce qui permet une continuation autorisée sans nouveau message Pilote.
3. Comparer les options de continuation à l'intérieur du travail cognitif et de délégation complémentaire ; vérifier les primitives SDK effectivement disponibles et les coûts/risques. Ne pas choisir une technique par avance.
4. Concevoir une continuation bornée, corrélée et cumulative : reprise sur sources/version/offset, conservation des résultats, absence de rerelecture ou double comptage injustifiés, protection face aux boucles et aux limites réelles. Toute condition de progression applicative doit être objective, non un verdict de pertinence imposé à Nora.
5. Prouver sur un scénario représentatif un dépassement utile de 300k au sein d'un même objectif, sans sollicitation artificielle du Pilote, et un arrêt honnête à une vraie limite. Vérifier également que le travail ordinaire ne consomme pas l'enveloppe simplement parce qu'elle est disponible.

## 6. Qualification, impacts, dépendances et gates (préparation)

**Blast radius à instruire :** D3 (admission, ressources, délégation, activité, commandes et production), D4/D5/D6 (consultation et continuité, sans transfert d'autorité), D7/D8 (collecte, lecture, qualification et historique), D9 (droits, provenance), UX Travail/Exécution/Résultats & preuves, données, sécurité, tests et documentation. Préserver les parcours reçus N05–N06.

**Preuves candidates à préciser après contrat fonctionnel :** tests déterministes et intégrés des frontières, reprise et idempotence, droits et intégrité ; consultation d'une réalisation Procura déjà enregistrée et mobilisation de sources antérieures ; Nora LIVE pour la conduite effective et la restitution ; Git REAL pour les références effectivement vérifiées ; navigateur pour déclenchement, navigation et consultation. Distinguer les niveaux de preuve et leurs limites. Aucun nouveau run Cursor LIVE n'est présupposé ; l'usage de restitutions existantes est prioritaire lorsque suffisant. Les réserves N05–N06 du registre §12 sont conservées ; ne corriger dans N07 que les écarts utiles à la capacité et à sa suite, avec exit explicite. Aucun élargissement FinOps/observabilité par défaut.

**Gates :** maturation et validation Morris du dossier complet ; qualification technique et SFIA v2.6 depuis Git ; mandat Cursor distinct, construction intégrée code/tests/doc ; revue et preuve ; réception et gates Git/promotion distincts. Aucune clôture ML5/R5 ni adoption induite. N08 exploite le bilan pour préparer la suite, sans réécriture du passé ni exécution automatique.

## 7. Registre de maturation

| Sujet | État au 13/12/2026 | Suite |
| --- | --- | --- |
| Fondements et Chat First | Principes confirmés par Morris en conversation | Compléter les mécanismes et invariants techniques, sans rouvrir gratuitement les principes |
| Autonomie et accès aux sources | Orientation confirmée ; couverture exhaustive non établie | Inventaire ciblé des outils, restrictions, droits et sources réellement accessibles |
| Continuation adaptative au-delà de 300k | Orientation confirmée ; solution technique non décidée | Analyse de faisabilité et d'impact selon §5.2, puis arbitrage si changement structurant |
| Contrat fonctionnel du bilan | v0.5 — principes confirmés, contenu interne libre et structuration de présentation confirmés au §4 | Définir la correspondance des informations, transmission minimale, références et révision |
| Restitution au Pilote | Organisation UX de référence confirmée par Morris : 3 onglets, synthèse et 4 sections, séparateurs, suppression des accès redondants | Correspondance des informations et qualification technique de la visionneuse ; affiner le rendu en construction |
| Architecture technique détaillée | Candidat incomplet | Consolidation des responsabilités et contrats, stratégie KEEP/ADAPT/RETIRE et preuves |
| Validation finale | NON PRONONCÉE | Morris, après maturation du dossier |

## 8. Sources Git et limites de lecture

Toutes les références ci-dessous se rapportent à `main@3532536d2a224611e99ea77f83d17d3880c1f7ca`, sous `projects/sfia-studio-next/`. Les constats sont fondés sur des lectures ciblées du code et des documents lors de la reprise et du brainstorming ; il ne s'agit pas d'une revue exhaustive R4, UX, tests ou consommateurs.

- `governance/SEF.md` (§4, §10), `governance/roadmap.md`, `governance/product-naming-conventions.md`.
- `governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md`, `2026-12-05-exclusivite-cognitive-nora.md`, `2026-12-08-delegation-cognitive-parallele.md`, `2026-12-09-reception-delegation-parallele-sortie-n05.md`, `2026-12-12-restitutions-obligatoires-et-lecture-progressive.md`.
- `conception-fonctionnelle/resultats-et-preuves.md` (précision de portée du 12/12) ; `architecture-technique/conducteur-cognitif-et-production-nora.md`, `architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md`.
- `construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md`, `registre-anomalies-simplification-realisation.md` (§12), `suivi-macro-lot.md` (§§39–41).
- `validation-qualite/qualification-integree/dossier-qualification-integree.md` (N07/N08 et réception N05–N06).
- `web/src/domains/conversation/`, `web/src/domains/proofs/`, `web/src/domains/execution/`, `web/src/components/figma/`, `web/src/db/schema.ts`, page projet et route qualification : sources ciblées identifiées au §5.

Le code, les paramètres runtime, les droits et la preuve de continuation au-delà du budget initial devront être vérifiés au moment de la qualification de construction. Les orientations du présent dossier ne constituent pas une preuve de comportement.
