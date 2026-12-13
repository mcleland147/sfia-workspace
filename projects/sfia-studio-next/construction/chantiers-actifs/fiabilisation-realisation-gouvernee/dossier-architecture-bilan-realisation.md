# SFIA Studio Next — Dossier d’architecture fonctionnelle et technique du bilan de réalisation

| Champ | Valeur |
| --- | --- |
| Version | v0.1 — dossier de travail candidat, 13/12/2026 |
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
| Frontière de responsabilité | Nora interprète et qualifie ; Studio reçoit, protège, contrôle objectivement, persiste et présente ; le Pilote décide. |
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
  J --> K[Réponse dans Travail]
  J --> L[Consultation Exécution et Résultats et preuves]
  L --> M[Décision du Pilote via D6]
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

## 3. Partie fonctionnelle — contrat du bilan (à instruire ensuite)

Le bilan est le résultat de la confrontation opérée par Nora ; il ne se confond ni avec le rapport Cursor ni avec une reformulation du Review Handoff. Il conserve la distinction entre faits, déclarations, observations, preuves et appréciation cognitive. Studio en assure la matérialisation et l'accès. Un bilan peut être défavorable sans être une production défaillante.

Les travaux à mener dans cette section, après consolidation des fondements :

- Définir les informations fonctionnelles nécessaires et leur proportionnalité à la nature de la réalisation ; partir des restitutions réellement produites, sans imposer une structure documentaire artificielle à Cursor.
- Définir la correspondance entre contenu original, contexte contractuel, vérifications et conclusions Nora, sans dénaturer les sources ni présenter une déclaration comme une preuve.
- Clarifier ce qui constitue un bilan produit, ce qui doit rester libre et ce qui doit être exploitable par Studio ; identité, provenance, version, évolution, historique et relation avec la décision humaine.
- Préciser comment le résultat de l'enregistrement est restitué à Nora et au Pilote et comment retrouver le bilan ultérieurement.

Aucun schéma de données, ensemble de rubriques obligatoires, format JSON, enum, nouvel objet physique ou choix de migration n'est arrêté ici. Les dispositions D8 actuelles sont les sources à confronter, non une structure à recopier mécaniquement.

## 4. Partie fonctionnelle — restitution au Pilote (à instruire après §3)

La conversation demeure le canal du travail et de sa restitution cognitive ; Résultats & preuves assure la consultation durable, Exécution la continuité depuis la tentative. L'interface présente les informations effectivement établies et leurs sources sans créer une seconde analyse. L'UX doit permettre de comprendre les résultats avant d'inspecter leur détail.

Les deux captures Procura fournies par Morris illustrent le suivi de la réalisation et l'espace Résultats & preuves. Elles concernent des réalisations différentes. Elles montrent un doublon de navigation et une présentation de bilan sans analyse Nora, avec identifiants techniques exposés. Elles ne constituent pas une preuve d'incohérence de données pour une même tentative. Les titres fonctionnels existants doivent être privilégiés ; les identifiants demeurent utiles dans la traçabilité technique.

À approfondir après définition du contenu : hiérarchie visuelle, correspondance avec les données, état des dossiers et bilans, onglets, lisibilité du panneau de gauche, accès aux pièces et aux détails, historique et continuité avec Nora. Pas de nouvelle maquette ni de refonte d'écran arrêtée à ce stade.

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
| Contrat fonctionnel du bilan | À instruire | Prochaine étape de conception après fondements |
| Restitution au Pilote | À instruire | Après définition du contenu et correspondance des informations |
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
