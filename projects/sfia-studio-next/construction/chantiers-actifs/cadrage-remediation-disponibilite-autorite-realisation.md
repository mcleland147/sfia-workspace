# SFIA Studio Next — Cadrage initial du macro-lot de disponibilité et d'autorité de réalisation

**Date :** 07/12/2026 — Europe/Paris  
**Autorité produit :** Morris  
**Nature :** cadrage documentaire initial D1 ; restitution des faits, des orientations déjà exprimées et des questions à instruire.  
**Statut :** DOCUMENTED / INITIAL FRAMING / NOT STARTED — non normatif ; ni VALIDATED SPEC, ni arbitrage de solution, ni GO de construction.  
**Périmètre :** deuxième macro-lot de remédiation N05, dans R5 / ML5 produit.

## 1. Contexte et résultat utilisateur recherché

N05 a été reçu avec réserves le 06/12. Morris a accepté deux macro-lots complémentaires : fiabilité et expérience du contrat, puis disponibilité et autorité de réalisation. Le premier prépare un contrat complet, consultable et révisable ; le second doit permettre au Pilote de réaliser une mission technique gouvernée dans le fonctionnement nominal du produit, avec les services et dépôts effectivement disponibles, les droits exacts et des résultats vérifiables.

Ce document amorce le référentiel ; il ne présume pas les solutions, le nombre de cycles, leur profil, la branche de réalisation ni la base future. Le macro-lot 1 n'est pas encore reçu.

**Trajectoire Morris du 07/12/2026 :** finalisation A/B/C et livraison DEV du macro-lot 1 → qualification et réception Morris → macro-lot 2 « Disponibilité et autorité de réalisation » → chantier transverse dédié à la restitution conversationnelle Nora / Studio → poursuite de la qualification intégrée selon les gates Morris. Aucun GO N06, merge, promotion ou adoption induit. Le chantier conversationnel est **KNOWN GAP — DEFERRED BY MORRIS / NO BUILD GO** ; le report n'est ni une correction ni une acceptation.

Références : [cadrage du macro-lot 1](cadrage-remediation-fiabilite-experience-contrat.md) ; [suivi du macro-lot 1](suivi-remediation-fiabilite-experience-contrat.md) ; [cadrage initial du macro-lot 2](cadrage-remediation-disponibilite-autorite-realisation.md) ; [trajectoire globale ML5/N05](suivi-realisation-gouvernee-et-resultats-ml5.md).

### Références de reprise

- [SEF v0.2](../../governance/SEF.md), [Roadmap](../../governance/roadmap.md), [nommage](../../governance/product-naming-conventions.md), [ENV-01](../../governance/environnements-recette-et-promotions.md), [versioning](../../governance/product-versioning.md).
- [Rapport N05 et registre R01–R35](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md), checkpoint 06/12 ; propriétaire des statuts de réserve.
- [Trajectoire ML4 Git / ML5 Cursor](../../governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md), [conduite cognitive native](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [exclusivité cognitive Nora](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md), [usage réel RECETTE et frontière d'autorité](../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md).
- [Préparation et réalisation gouvernée](../../conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md), [Git gouverné](../../conception-fonctionnelle/integration-git-gouvernee.md), [production contractuelle native](../../architecture-technique/nora/contrat-technique-production-contractuelle-native.md), [as-built socle contractuel/documentaire](../as-built/as-built-socle-contractuel-documentaire.md), [as-built expérience/continuité](../as-built/as-built-experience-continuite-contrat.md).
- SFIA v2.6 externe : guide de routage et template canonique à relire à la ref applicable lors du futur contrat, pas de nouveau template.

| Référence distante vérifiée | SHA |
| --- | --- |
| main | 48314eb3f66ce4df7d1b7736196da12d78991cce |
| Candidat RECETTE protégé | d73083369d622f2b01e1cd879d8fe8a784e7c33f |
| Candidat technique du lot 1 | aa24112b81ceb8a0d978cb02ed8b76b233e89721 |
| Handoff du lot 1 | 867a2d681d5b873f2be2e7d8446d3a8aa74c478d |
| Branche documentaire, base avant consolidation | 62139df0ac75c22e68c2b24c7d0c8b5453179dba |

[candidat aa24112b](https://github.com/mcleland147/sfia-workspace/commit/aa24112b81ceb8a0d978cb02ed8b76b233e89721) ; [handoff 867a2d68](https://github.com/mcleland147/sfia-workspace/blob/867a2d681d5b873f2be2e7d8446d3a8aa74c478d/sfia-review-handoff/latest-chatgpt-review.md). DEV 8180a721 :3100 et RECETTE d7308336 :3200 selon dernier rapport ; aucun changement runtime lors de cette consolidation. État local, bases et processus NON OBSERVÉS directement. Nouveau mandat A/B/C autorisé par Morris, résultat non reçu. La base du lot 2 sera requalifiée après réception du lot 1.

## 2. Acquis et décisions déjà applicables (pas de nouvel arbitrage)

- Nora, unique autorité cognitive, choisit les capacités, les sources et prépare le contrat ; Studio matérialise les faits, protège l'identité, les versions, les droits et les effets ; le Pilote décide via HumanDecision.
- Git facultatif pour la création/continuation d'un projet ; identité, installation GitHub App, droits effectifs, rattachement projet et choix du dépôt/ref sont distincts.
- Git référence documentaire des réalisations Cursor ; Nora choisit les documents nécessaires, propose si besoin la publication native sous autorité du Pilote. Pas de gate documentaire systématique ni canal temporaire concurrent.
- Préparation D7 native unique, admission durable, fencing, empreintes, non-duplication, historique. Contrat intégral (six rubriques et instruction), confirmation Oui/Non de la version exacte, aucune exécution avant décision humaine et vérifications.
- READY obligatoire et C5 de campagne sont superseded dans le parcours nominal. Conserver les états historiques lisibles et les contrôles réellement opposables. Pas de préflight MCP bloquant ni d'administration Cursor par Studio.
- RECETTE cible d'usage durable réel (Nora LIVE, Git REAL, Cursor LIVE) pour les capacités effectivement livrées ; pas de dépôt/projet/contrat imposé par scénario. Cette orientation n'autorise aucun effet réel par l'intégrateur ni N06.
- Préserver rapport SDK, Review Handoff produit et productions Git, responsabilités distinctes ; ne pas confondre obligations de restitution et autorisations d'écriture. La preuve réelle des productions reste différée.

## 3. Axes initiaux à instruire (organisation candidate, non arbitrée)

### A — Disponibilité Git multi-dépôts et droits (R13, R25, R31, R35)

Constat N05 : un seul dépôt proposé alors que Morris souhaite choisir parmi les dépôts accessibles à son compte et à l'installation. La cause exacte en usage n'est pas établie.

Pistes statiques revérifiées sur aa24112b :
- `web/src/domains/integrations/github-app-config.ts` : dépôt primaire Chantiers360 et allowlists de lane ; WRITE distinct de READ. Ne pas confondre restriction de campagne à retirer et véritable restriction de sécurité.
- `github-app-user-oauth.ts` : appel d'énumération avec per_page=100 et fonction assertSandboxRepoInList ; pagination complète, appelants et conditions de refresh à examiner.
- `real-github-provider.ts` : contrôles d'allowlist sur ressources de l'installation.

Questions : quels dépôts sont réellement visibles/autorisés, selon l'identité et l'installation ? Quels filtres relèvent du fournisseur, de la configuration, des droits Studio et du rattachement ? Comment choisir dépôt/branche/ref, ajouter/retirer un dépôt, actualiser ou révoquer sans élargir les droits ? Quelle frontière entre capacité Git Studio et accès Git propre à Cursor ?

Résultat candidat : inventaire exhaustif des dépôts accessibles dans les limites réelles, sélection explicite, rattachement facultatif et évolutif, erreurs honnêtes, révocation opposable. Tests multi-dépôts et multi-projets, pagination et négatifs (dépôt non autorisé, retiré, détaché, droit révoqué). Aucun remplacement d'architecture ou assouplissement d'ACL décidé.

### B — Disponibilité durable et modes d'intégration (R25–R27)

RECETTE ne doit pas nécessiter d'armement par scénario. Une racine durable RECETTE a été configurée localement selon les preuves antérieures ; le provisionnement durable versionné reste à qualifier. `web/src/domains/execution/cursor-sdk-adapter.ts` : resolveCursorAdapterMode retourne SCRIPTED hors LIVE ; qualifier absence/invalidité de configuration, empêcher un fallback silencieux dans une lane d'usage sans dégrader les tests explicitement SCRIPTED. Examiner les modes Nora/Git selon impact.

Questions : quelles configurations de lane sont propriétaires, quelles vérifications au démarrage et quels diagnostics ? Comment préserver worktrees/builds, base, rôle, secrets, volumes, sessions et racine par lane ? Quels scripts existants provisionnent et vérifient le workspace ? Comment distinguer indisponibilité effective et contrôle artificiel de campagne ?

Résultat candidat : disponibilité durable et explicite, erreurs intelligibles, tests RECETTE-like sur plusieurs projets/dépôts et protections maintenues, aucune configuration administrative Cursor/MCP modifiée par Studio. Aucune migration, livraison RECETTE, intervention DEV ou effet externe implicite.

### C — Mandat exact et autorité au point d'effet (R14/R16 superseded, R17, R24, R25, R32, R35)

N05 Procura : branche/base non établies, contradictions entre exclusion de publication et obligations communes, anciens diagnostics internes mêlés au STOP. Le lot 1 a amélioré la formulation, mais le contrôle effectif reste ouvert.

Pistes statiques à aa24112b :
- `web/src/domains/execution/cursor-attempt-service.ts` : consommation de gitScope.publicationOps dans le contrôle du mandat ; un besoin Git en lecture ou travail local n'est pas une autorisation de mutation distante. Le lot 1 n'a pas vidé publicationOps pour éviter de bloquer la préparation ; vérifier les consommateurs et ne pas lever les contrôles.
- `mandate-applicability.ts` : assessDeterminingD4Dependencies et assessTechnicalContractMandateApplicability sont distinctes ; vérifier le chemin d'effet réel. Le tableau facultatif volets.realizationSources du lot 1 n'est pas un modèle de restrictions opposables.
- `technical-contract.ts`, `technical-contract-fingerprint.ts`, `cursor-attempt-service.ts`, `cursor-sdk-adapter.ts` : contrat/version/empreinte exacts, intégralité de transmission, décisions, contrôles et reprise. Une projection textuelle nouvelle peut diverger de l'empreinte d'une transmission historique ; vérifier le fail-closed sans réécrire le passé.

Questions : quelles restrictions documentaires sont réellement opposables (R24), sous quelle identité/version et condition explicite ? Quels contrôles doivent être appliqués au point d'effet, notamment droits, révocation, dépôt/ref/branche/base, chemins, scope, STOP et opérations autorisées ? Quels faits relèvent de Nora et quels contrôles relèvent de Studio ? Une citation ou une source nécessaire n'est pas automatiquement une dépendance bloquante ; pas de nouveau moteur de fraîcheur. Qualifier une solution dans l'existant, STOP si nouveau modèle, politique, migration ou arbitrage d'autorité nécessaire.

Résultat candidat : confirmation humaine de la version exacte, permissions et restrictions effectives, non-exécution en cas d'inapplicabilité, aucun Oui implicite, aucun dispatch pour clarifier un mandat. R24 et protections applicables à établir avant N06, avec limites explicites. R07/R10 et réception réelle à arbitrer pour N06/N07, jamais déclarées prouvées par substitution.

### D — Tentatives, refus, dispatch, supervision et reprise (R17, R30–R32, R34, R35)

Procura : après Non, « Réalisation refusée » dans le registre mais « Tentative préparée » dans le suivi ; nouvelle confirmation observée. Le code à aa24112b contient refuseCursorExecution et une projection « Tentative préparée » dans realization-followup.ts ; l'état propriétaire et les consommateurs doivent être examinés. La concurrence DISPATCHED perdue lors d'une réconciliation et la révocation d'accès aux rapports restent ouvertes. Pas de claim que les tests C4/C5 historiques sont tous soldés.

Questions : comment distinguer préparation, refus, confirmation, dispatch effectif, tentative en cours, STOP, reprise, résultat inconnu et clôture ? Comment démontrer idempotence et rapprochement sans second envoi ? Comment vérifier l'autorité après révocation et éviter une fuite de preuve ? Quelles limites du SDK sont réellement opposables (notamment confinement) ?

R34 : contrôler read-only, sous mandat adapté, la tentative refusée préfixe efx_6f9363e5, la V1 Procura et les corrélations décision/dispatch/nouvelle préparation ; ne pas présumer un compteur de tentatives nul ni confirmer une popup. Les données locales ne sont pas vérifiées ici.

Résultat candidat : états propriétaires et projections d'exécution exacts, refus sans appel fournisseur, reprise et STOP cohérents, protections de concurrence, révocation et non-fuite. Les états factuels restent du lot 2 ; la synthèse conversationnelle Nora/Studio est différée.

### E — Restitutions opérationnelles, preuves et chaîne documentaire (R07–R10, R24, R28, R31–R32, R35)

Les trois restitutions sont conservées. `restitution-obligations.ts` compare les chaînes canoniques via obligationsMatchCanonical et format v1 ; éviter d'invalider les anciens contrats par une réécriture éditoriale. Le lot 1 traite présentation et audit de fond compatible ; le lot 2 doit examiner les consommateurs D8/D9 réels, corrélation contrat/version/tentative, preuves accessibles, droits, collecte, manifestes, références Git, rapport original et limites du SDK.

Six échecs rapportés lors des travaux du lot 1 : cinq dans ml5-c4-triple-restitution (D8, collecte concurrente, détachement, révocation, pièce inaccessible), plus C6 publication-nora-cloture. Reproduits sur 3b4dc3dd selon Cursor, seuls deux explicitement rattachés à la base aa467df5 ; ne pas déclarer les six tous préexistants au lot 1. C6 : la révision 2 a été résolue malgré focus 3 selon la trace de finalisation ; la condition de publication reste UNQUALIFIED. Instruire sa cause et sa légitimité sans affaiblir l'autorité ni changer l'assertion pour obtenir PASS.

Résultat candidat : preuves distinctes et vérifiables, retours originaux préservés, pas de fuite après révocation, conditions de collecte et reprise explicites, traitement des échecs avec preuve ou réserve motivée. REAL N06/N07 sous décision distincte. Pas de changement de format, de politique de restitution ou de stockage sans arbitrage si structurant.

## 4. Cartographie initiale des réserves et frontières

| Réserve(s) | Affectation / preuve à instruire |
| --- | --- |
| R13 | A — inventaire dynamique et rattachement, droits réels et révocation |
| R14, R16 | SUPERSEDED ; non-régression du parcours de remplacement, pas de recréation READY/C5 |
| R17 | D — états propriétaires d'exécution et décision ; synthèse conversationnelle au chantier différé |
| R24 | C/E — dépendances opposables et contrôles au point d'effet, OPEN préalable N06 |
| R25–R27 | A/B/C — disponibilité, modes explicites, provisioning durable, tests sans armement |
| R30–R31, R34 | D/E — refus, rapprochement, concurrence, révocation, preuve read-only Procura |
| R32 | C/E — mandat exact et cohérence restrictions / publication / transmission |
| R07–R10 | Interfaces lot 1 → lot 2 et preuve réelle N06/N07 à arbitrer |
| R28, R35 | Documentation et sécurité/qualité transverses selon impact, pas de clôture automatique |
| C6 et cinq échecs historiques | E/D/C selon cause démontrée ; restent ouverts |
| R12, reliquats conversationnels R17/R22/R23 | Acquis conservés ; chantier transverse après lots 1 et 2, NO BUILD GO |

Cartographie de travail, non changement des statuts du registre. Toute dépendance de sécurité bloquante doit être instruite avant un effet réel. Ne pas reporter mécaniquement une protection requise. N01–N04 restent dans leur registre.

## 5. Périmètre, risques, preuves et préparation du futur mandat

**IN candidat :** disponibilité nominale, droits et rattachements, configuration durable, exactitude du mandat, point d'effet, tentatives et supervision, restitution opérationnelle et preuves, documentation synchronisée et non-régression. Un résultat utilisateur cohérent, un intégrateur et une preuve intégrée ; découpage en cycles à déterminer selon dépendances, charge et risques.

**OUT :** refonte conversationnelle Nora/Studio ; nouveau moteur cognitif ou de qualification ; READY/C5 ; administration Cursor/MCP ; réécriture historique, reset ou migration non autorisée ; nouveau modèle de persistance ou d'autorité sans arbitrage ; promotion, merge, release, effet REAL ou N06 sans GO. Pas de reprise générale de l'ancien Studio ni de N01–N04.

**Preuves candidates :** inspections du code et des consommateurs, tests déterministes et PostgreSQL isolé, transports substitués sur chemin propriétaire (mandat → décision → admission → payload → tentative → résultats), négatifs droits/projet/dépôt/version/STOP/révocation/concurrence, navigation et états applicatifs, configuration et build identifiables, vérification read-only Procura. Distinguer strictement navigateur, Nora LIVE, SDK substitué et réception Cursor LIVE. Les preuves naturelles disproportionnées peuvent être reportées avec propriétaire, scénario et exit. Les preuves REAL nécessaires à N06/N07 ne sont pas acquises.

**Avant construction :** réception lot 1 et état exact du candidat ; Next Pre-check complet (SEF, Roadmap, décisions, ref/HEAD/base, code, architecture, preuves et environnement) ; diagnostic des causes ; qualification du blast radius (API, droits, DB, données, UI, SDK, CI, tests, coûts, sécurité) ; arbitrages Morris sur les choix structurants ; organisation, périmètre et contrat d'acceptation ; routing/template SFIA v2.6 et GO distinct. Chaque livraison technique sous mandat doit publier le candidat source complet et le Review Handoff, avec SHA exact, relecture et preuves. Le suivi d'exécution du lot 2 sera ouvert lorsque son organisation sera qualifiée.

**Gate de sortie candidat :** résultat intégré et protections établies, réserves et limites affectées, preuve proportionnée, revue indépendante et décision Morris. Puis cadrage du chantier conversationnel dédié et poursuite de la qualification selon la trajectoire décidée ; aucun GO N06 induit.

## 6. Chantier suivant — restitution conversationnelle Nora / Studio

**Trajectoire Morris du 07/12/2026 :** finalisation A/B/C et livraison DEV du macro-lot 1 → qualification et réception Morris → macro-lot 2 « Disponibilité et autorité de réalisation » → chantier transverse dédié à la restitution conversationnelle Nora / Studio → poursuite de la qualification intégrée selon les gates Morris. Aucun GO N06, merge, promotion ou adoption induit. Le chantier conversationnel est **KNOWN GAP — DEFERRED BY MORRIS / NO BUILD GO** ; le report n'est ni une correction ni une acceptation.

L'objectif sera de permettre une réponse de Nora cohérente avec son travail cognitif et les résultats applicatifs réels de Studio, sans deux voix contradictoires. La continuation cognitive existante est une piste, pas une solution validée. Le futur cadrage examinera les capacités transverses, le cycle du tour, les résultats d'outils, admission, finalisation, streaming, reprise, budgets, idempotence et activités. Ce sujet ne constitue pas un sous-travail du présent macro-lot. Voir [suivi global](suivi-realisation-gouvernee-et-resultats-ml5.md).

**Prochaine action :** terminer et qualifier le lot 1 ; ensuite approfondir le présent cadrage avec Morris. Aucun contrat d'exécution du lot 2 préparé ou autorisé par cette publication.
