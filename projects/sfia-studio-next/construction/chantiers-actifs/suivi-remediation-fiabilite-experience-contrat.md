# SFIA Studio Next — Suivi du macro-lot de fiabilité et d'expérience du contrat

| Champ | Valeur |
| --- | --- |
| Date / version | 07 décembre 2026 — v0.2, revue et acceptation avec réserves du cycle 1 |
| Nature | Suivi opérationnel vivant D1, non normatif, sur branche candidate ; ne remplace ni le cadrage, ni la Roadmap, ni le registre N05, ni le contrat Cursor |
| Autorités | Morris arbitre et valide ; ChatGPT prépare, revoit et tient le suivi ; Cursor réalise et apporte les preuves |
| Mandat initial | Morris demande la création directe sur Git d'un document de suivi au même emplacement que le cadrage ; création et publication mono-fichier sur la branche documentaire existante ; relecture Morris attendue |
| Organisation | Deux cycles successifs dans un macro-lot unique, avec revue intermédiaire et qualification finale commune ; organisation validée Morris le 07/12 ; reprise corrective du cycle 1 intégrée |
| État courant | CADRAGE PUBLIÉ / ORGANISATION VALIDÉE / CYCLE 1 ACCEPTÉ AVEC RÉSERVES PAR MORRIS / CYCLE 2 AUTORISÉ EN ORIENTATION, CONTRAT À PRÉPARER / NOT STARTED |
| Programme | N05 ACCEPTED WITH RESERVES ; N06–N08 NOT RUN ; N06 NOT AUTHORIZED ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED |
| Prochain jalon | Préparer puis lancer sous mandat borné le contrat du cycle 2 sur le candidat technique 8767c39a ; qualification intégrée du macro-lot avant revue Morris |

## 1. Objet et références

Ce macro-lot doit permettre au Pilote d'obtenir, consulter et faire évoluer naturellement avec Nora un contrat d'exécution complet, cohérent, techniquement exploitable, lisible et fidèle aux faits applicatifs, avec des sources Git pertinentes rendues accessibles à Cursor. Le second macro-lot de remédiation N05, « Disponibilité et autorité de réalisation », demeure distinct.

Le [cadrage de référence](cadrage-remediation-fiabilite-experience-contrat.md) porte les sept sujets, les arbitrages Morris, les limites et la cartographie des 35 réserves N05. Référence immuable : commit [e1f13f0a](https://github.com/mcleland147/sfia-workspace/commit/e1f13f0aed3eed80f75ec5e66702a1bd2704d278), blob 855e7ba1b33a18ae3dc9287c90cf98218a061708. Le présent suivi précise uniquement son organisation d'exécution : deux cycles successifs, avec reprise corrective du premier si nécessaire, au lieu de l'hypothèse initiale d'un contrat unique. Les exigences de fond et les arbitrages du cadrage sont conservés ; aucune nouvelle spécification produit ni décision d'architecture n'est induite.

Sources de pilotage et de qualification :
- [SEF v0.2](../../governance/SEF.md), notamment SEF-02/05/06/08/09/10/11 et §10 ; [Roadmap](../../governance/roadmap.md) ; [ENV-01](../../governance/environnements-recette-et-promotions.md) ; [nommage](../../governance/product-naming-conventions.md).
- [Rapport N05 et registre R01–R35](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md), checkpoint courant du 06/12.
- [Décision ML4/ML5](../../governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md), [conduite cognitive native](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [exclusivité cognitive](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md), [frontière d'autorité RECETTE](../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md).
- [Production contractuelle native](../../architecture-technique/nora/contrat-technique-production-contractuelle-native.md), [préparation cognitive et réalisation gouvernée](../../conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md), [intégration Git gouvernée](../../conception-fonctionnelle/integration-git-gouvernee.md), [contrat visuel page 12](../evidence/realization-contract-ux/contrat-visuel.md).
- SFIA v2.6 externe : `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` et `prompts/templates/sfia-cycle-execution-template.md`, à relire à la ref applicable avant chaque prompt. Pas de template concurrent.

### 1.1 Références Git et environnements au checkpoint du 07/12

| Référence distante | SHA / état |
| --- | --- |
| Dépôt | mcleland147/sfia-workspace |
| main (baseline intégrée) | 48314eb3f66ce4df7d1b7736196da12d78991cce |
| Candidat technique RECETTE : fix/next-recette-operational-authority | d73083369d622f2b01e1cd879d8fe8a784e7c33f |
| Branche documentaire : docs/next-n05-qualification-consolidated | aa467df5a4a704340d5e4a3e260cd33167409ade — base de cette mise à jour documentaire ; HEAD de publication à constater dans Git |
| Branche de réalisation | fix/next-contract-reliability-experience — HEAD 8767c39ae39c7244a3adf2c8d88965d6330d70b0 ; base initiale aa467df5 ; base du cycle 2 = 8767c39a |
| Candidat cycle 1 | 8767c39ae39c7244a3adf2c8d88965d6330d70b0 — accepté avec réserves ; non mergé |
| Candidat cycle 2 | NON PRODUIT |

État local, runtime et DB NON OBSERVÉS par ChatGPT ; RECETTE :3200 au candidat d7308336 et DEV :3100 au candidat f1bdbc68 selon la Roadmap et les handoffs, pas de nouvelle observation. Préserver les deux lanes, les données existantes (notamment Procura) et l'historique. Aucun cutover, reset, migration ou changement d'environnement autorisé par ce suivi. Un candidat documentaire n'est pas une baseline intégrée.

## 2. Organisation retenue et dépendances

| Ensemble de travail | Cycle 1 — Socle contractuel et documentaire | Cycle 2 — Expérience et continuité utilisateur |
| --- | --- | --- |
| A — Production et composition contractuelles | Principal : production Nora, structure, corps, restitution et payload | Non-régression et qualification sur le socle |
| B — Chaîne documentaire Nora, Git et Cursor | Principal : faits documentaires, sélection, publication et références | Présentation des sources et parcours intégrés |
| C — Intégrité et continuité | Partie indispensable : admission, versionnement, empreinte, persistance, continuité nécessaire à la publication et transmission | Partie restante : consultation, reprise naturelle multi-contrats, restitution conversationnelle et activité |
| D — Expérience utilisateur | Adaptations minimales indispensables à la compatibilité des interfaces | Principal : registre, visionneuse, hiérarchie, instruction, rubrique 5 |

Justification : A et B sont fortement liés par le contenu et les références du contrat. Leur évolution affecte directement le corps canonique, son empreinte et son admission/versionnement (C). Reporter ces garanties introduirait un risque de divergence entre contrat produit, inspecté et transmis. La présentation D peut être réalisée après stabilisation des interfaces, sans nouveau moteur. La continuité indispensable à la chaîne documentaire est à prouver dès le cycle 1 ; les parcours plus larges et leurs corrections ciblées relèvent du cycle 2.

Une seule branche candidate de réalisation, mandats successifs par cycle, reprise corrective comprise, un intégrateur Cursor responsable, une revue indépendante ChatGPT après chaque cycle et un GO Morris distinct avant le suivant. Pas de PR, merge ou mise à disposition RECETTE intermédiaire automatique. Parallélisme interne seulement si fichiers et interfaces maîtrisés, sans écritures concurrentes sur le socle partagé ; tests intégrateurs communs. Les deux cycles ne sont pas deux macro-lots ni deux promotions.

### 2.1 Répartition des sept sujets du cadrage

| Sujet du cadrage | Cycle 1 | Cycle 2 |
| --- | --- | --- |
| 1 — Nommage et identité | Production des titres métier ; stabilité des identités | Hiérarchie et affichage |
| 2 — UX/UI de consultation | Compatibilité minimale | Présentation complète |
| 3 — Qualité de l'instruction technique | Production, structure, profondeur | Vérification intégrée |
| 4 — Cohérence et restitution intégrale | Composition, obligations, exactitude du payload | Lisibilité et restitution utilisateur |
| 5 — Sources et publication | Contexte, proactivité, publication, références, reprise indispensable | Présentation, parcours et non-régression |
| 6 — Continuité, intégrité, versionnement | Garanties techniques du socle, V1/V2, historique | Consultation et reprise naturelle multi-contrats |
| 7 — Fidélité des réponses et activités | Non-régression indispensable, aucun faux succès | Correction approfondie des projections et réponses |

## 3. Cycle 1 — Socle contractuel et documentaire

| Paramètre | Valeur |
| --- | --- |
| État | ACCEPTED WITH RESERVES BY MORRIS — 07/12/2026, candidat 8767c39a ; qualification naturelle différée |
| Profil SFIA | Critical — réalisation initiale et reprise corrective |
| Base / branche | aa467df5 → 3b4dc3dd → 8767c39a ; fix/next-contract-reliability-experience |
| Rapport | Review Pack Full ; Review Handoff required / publish-in-cycle, L3 borné selon template v2.6 |
| Résultat attendu | Contrat complet, structuré, persistant, révisable, cohérent et transmissible intégralement avec les sources Git sélectionnées |
| Gate de sortie | Revue ChatGPT READY WITH RESERVES ; Morris accepte le cycle 1 avec réserves et la trajectoire du cycle 2 le 07/12 |

### 3.1 Registre de travaux

Les états ci-dessous concernent la remédiation, pas l'existence des capacités antérieures.

| Travail | Périmètre et résultat | Réserves liées | État initial |
| --- | --- | --- | --- |
| Production Nora | Titres courts et stables ; instruction technique structurée, proportionnée, mission finale complète ; autonomie cognitive, pas de contrôle sémantique Studio | R01–R03 (production), R09–R10, R33 | IMPLEMENTED — NATURAL BEHAVIOR NOT PROVEN |
| Composition canonique | Quatre engagements, six rubriques et instruction intégrale conservés ; contributions Nora/Studio cohérentes ; restitutions SDK/handoff/productions maintenues et articulées ; clarification éditoriale du mandat et des STOP | R06–R07, R09, R32 (éditorial) | IMPLEMENTED — contrôle effectif Git reporté au macro-lot 2 |
| Contexte documentaire | Correspondances document/révision/publication accessibles à Nora, consultation ciblée y compris publications anciennes ; titres, type, provenance, accès, référence et commit vérifiés | R08, R18, R20 | PARTIAL COVERAGE VERIFIED — branche, révision, pagination ciblée ; fidélité du journal et limites d'accès à compléter |
| Chaîne documentaire | Sources consultées distinctes des sources de réalisation ; Nora proactive, publication native sous décision Pilote ; document déjà publié, nouvelle révision, refus/échec et reprise du même travail ; pas de merge automatique ni nouveau gate | R08, R18, R20, R22, R24 (représentation) | IMPLEMENTED / PARTIAL COVERAGE VERIFIED — reprise naturelle et chaîne intégrée à qualifier |
| Admission et versionnement | Opération native unique ; V1/V2 complètes, empreintes et filiation exactes ; non-duplication, fencing, reprise après perte d'ACK, ancienne version intacte ; aucun transfert implicite d'autorité | R11, R15 (socle), R22–R23, R29, R33 | PARTIAL COVERAGE VERIFIED — V1/V2 et non-régression rapportées ; parcours naturel différé |
| Transmission et compatibilité | Contrat inspectable intégralement, capture du payload SDK substitué et métadonnées distinctes ; adaptations UI strictement nécessaires ; accès et sécurité applicative préservés | R06–R09, R24, R32, R35 (impacts) | PARTIAL COVERAGE VERIFIED — adaptateur SCRIPTED ; service de dispatch et reprise historique à qualifier au macro-lot 2 |
| Qualification et documentation | Tests déterministes, intégration PG/SDK substitué, exercices naturels autorisés, revue des consommateurs et synchronisation des sources Next | R14/R16 (remplacement), R28, R35 (impacts) | REVU — deux publications vérifiées ; limites techniques et naturelles tracées |

### 3.2 Frontière technique et critères de sortie (contrat initial, à lire avec le checkpoint §3.3)

- Examiner les propriétaires existants (production native, bridge, contrat, empreintes, continuité, restitution, outils D4/Git et publication) avant modification. Qualifier blast radius API/données/UX/SDK/droits/tests et maintenir la compatibilité historique.
- Prouver un contrat V1 complet, une V2 qui conserve la mission applicable et une reprise après publication sans duplication ; vérifier une référence de réalisation exacte, une publication ancienne, une nouvelle révision et un refus ou échec sans effet fictif. Tester les négatifs d'identité, de propriété, de droits et de révocation liés au delta.
- Démontrer la conservation des quatre engagements, six rubriques, instruction, preuves, obligations, restrictions et références dans le payload réellement remis au SDK substitué ; distinguer empreinte du corps et empreinte de transmission.
- Laisser un socle inspectable et stable au cycle 2, avec interfaces, données, limites et tests documentés ; ne pas reporter une garantie d'intégrité indispensable au cycle suivant.
- R24 : qualifier les usages et la représentation des dépendances opposables à partir des modèles existants ; ni toute citation ni toute révision interne ne deviennent bloquantes. Contrôle au point d'effet coordonné avec le macro-lot 2. STOP et arbitrage Morris si changement structurant de modèle, persistance ou politique d'autorité nécessaire.
- OUT : finition visuelle générale, correction approfondie de l'activité et des parcours de consultation non indispensables au socle ; disponibilité multi-dépôts et modes opérationnels du macro-lot 2 ; aucune publication métier réelle ou dispatch Cursor LIVE pour prouver le cycle. Publication de test uniquement sous mandat explicite et borné.
- Exit : Review Pack Full mono-cycle, handoff distant relu, SHA candidat, delta, tests et limites ; revue ChatGPT puis décision Morris. Pas de déclaration d'acceptation du macro-lot entier.

### 3.3 Checkpoint de revue et acceptation du cycle 1 — 07/12/2026

| Exécution | Candidat immuable | Handoff immuable | Revue ChatGPT |
| --- | --- | --- | --- |
| Réalisation initiale, 02:07 | [3b4dc3dd9becc520d08ed6c508676ced487408d0](https://github.com/mcleland147/sfia-workspace/commit/3b4dc3dd9becc520d08ed6c508676ced487408d0) | [5810c705362446174dc82f9e9ad9100e60831885](https://github.com/mcleland147/sfia-workspace/blob/5810c705362446174dc82f9e9ad9100e60831885/sfia-review-handoff/latest-chatgpt-review.md) | NOT READY — TARGETED REMEDIATION REQUIRED |
| Reprise corrective, 02:30 | [8767c39ae39c7244a3adf2c8d88965d6330d70b0](https://github.com/mcleland147/sfia-workspace/commit/8767c39ae39c7244a3adf2c8d88965d6330d70b0) | [4211d75a430386d1d70e94e160676af9a83225d6](https://github.com/mcleland147/sfia-workspace/blob/4211d75a430386d1d70e94e160676af9a83225d6/sfia-review-handoff/latest-chatgpt-review.md) | READY WITH RESERVES — accepté par Morris |

Publication projet et handoff vérifiés indépendamment sur Git pour les deux réalisations. Reprise : 13 fichiers, +501/-87 ; cumul du cycle 1 depuis aa467df5 : 18 fichiers, +888/-55. Arbre candidat final 1e836d28b9987f8113ee6de9cfed09bd57a5d838 ; web a616d25348271bb5650a51e0aa8c89d430541a95 ; web/src fd644467f414ec2b0620a44241641c3a5d30e7c8. Handoff final blob e387ca9173710d2769cba69ba79a05fc897e8c11. [Diff cumulé](https://github.com/mcleland147/sfia-workspace/compare/aa467df5a4a704340d5e4a3e260cd33167409ade...8767c39ae39c7244a3adf2c8d88965d6330d70b0). Pas de merge, promotion, GO N06 ou acceptation globale du macro-lot.

Acquis : production Nora (titre et instruction), repères Studio séparés, besoin Git distinct de publication, sources observées reprises dans le bridge, branches cible/effective distinguées, recherche de publications par révision, représentation facultative persistée `volets.realizationSources` sans migration, suppression du stub R24, maintien de D7 natif, fencing, empreintes et trois restitutions. V1/V2 et lecture de publications testées en PG ; transmission testée à l'adaptateur SCRIPTED. Ne pas confondre ces preuves avec un parcours complet de dispatch ou publication/reprise naturelle.

Réserves acceptées et affectation :

| Reliquat | Affectation / exit |
| --- | --- |
| Journal D4 après réduction du budget (R08/R18) : couverture, plages, notes et métriques fondées sur l'extrait initial, pas le contenu restitué | Cycle 2, en début de réalisation : aligner sur le payload final ; test budget réduit et couverture effectivement observée, aucune lecture fictive. Limites de budget et faits d'accès locaux honnêtes. |
| Sélection explicite de révision documentaire : test publication-nora-cloture C6 AWAITING_CLARIFICATION au lieu de COMPLETED | Cycle 2 : qualifier cause et continuité ; correction ciblée si applicable, sans nouvelle interprétation Studio. |
| Cinq échecs ml5-c4-triple-restitution (D8, collecte concurrente, détachement, révocation, pièce inaccessible) | Macro-lot 2 ; six échecs au total reproduits sur 3b4dc3dd selon Cursor, deux seulement explicitement rattachés à aa467df5. Ne pas les déclarer tous antérieurs au cycle 1 ni clôturés. |
| publicationOps et droits d'écriture malgré gitEffect=read ; R24 et contrôles au point d'effet | Macro-lot 2 avant N06. Sources de réalisation ≠ restrictions opposables. |
| Compatibilité reprise des transmissions historiques après évolution de la projection ; preuve de dispatch intégral depuis décision humaine | Macro-lot 2 ; préserver empreintes et comportement fail-closed ; qualifier le reliquat sans dispatch REAL. |
| R07/R10 et réception/exécution Cursor LIVE, qualité des productions et restitutions réelles | N06/N07 après protections applicables et GO distinct. |

**Arbitrage Morris sur les preuves :** qualification technique proportionnée par Cursor ; observations cognitives naturelles reportables lorsque difficiles ou disproportionnées, sans nouveau harness ni fausse preuve. Scénarios à jouer par Morris sur DEV ou RECETTE après mise à disposition autorisée du candidat intégré : (1) titre court et stable à la révision, (2) instruction technique approfondie et structurée, (3) Git requis sans push, (4) document interne nécessaire : proposition proactive de publication puis reprise, (5) V1/V2 : mission complète et historique intact. Tous IMPLEMENTED — NATURAL BEHAVIOR NOT PROVEN. La chaîne publication autorisée/résultat/reprise intégrée reste partiellement couverte ; qualifier techniquement les interfaces existantes si proportionné. Aucun effet métier REAL pour forcer une preuve.

Tests rapportés : première réalisation typecheck CI PASS, 39+50+1 PASS et publication-target-post-uat PASS ; reprise typecheck CI PASS, 22 PASS, production native et continuité PASS (nombre non détaillé), 6 échecs/13 PASS sur deux suites historiques. Pas de réexécution indépendante par ChatGPT. DEV 3100 et RECETTE 3200 rapportés HTTP 200 et inchangés ; état local/runtime/DB NON OBSERVÉ. Schéma 032, 0.0.0-dev, NO RELEASE.

## 4. Cycle 2 — Expérience et continuité utilisateur

| Paramètre | Valeur |
| --- | --- |
| État | GO Morris de passage et de préparation — NOT STARTED ; contrat à émettre |
| Profil SFIA proposé | Standard ; requalifier Critical si impacts structurants avérés |
| Base / branche | 8767c39ae39c7244a3adf2c8d88965d6330d70b0 ; fix/next-contract-reliability-experience ; suivi v0.2 lu à sa référence documentaire distincte |
| Rapport | Review Pack Full ; Review Handoff required / publish-in-cycle, L3 borné |
| Résultat attendu | Parcours naturel complet, contrat intégral lisible, identité et historique cohérents, réponses et activités fidèles |
| Gate de sortie | Qualification intégrée du macro-lot 1, revue ChatGPT puis décision Morris ; pas de GO N06 induit |

### 4.1 Registre de travaux

| Travail | Périmètre et résultat | Réserves liées | État initial |
| --- | --- | --- | --- |
| Fidélité documentaire résiduelle | Corriger couverture/plages/notes/métriques après réduction effective du payload D4 ; qualifier budget et limites d'accès locaux | R08, R18 | À FAIRE — priorité initiale |
| Registre et identité | Hiérarchie intervention/contrat/version/tentative ; titres lisibles et répétitions supprimées sans renommer les historiques | R01–R03 | À FAIRE |
| Visionneuse | Six rubriques, espacements, listes et sous-sections ; contenu long, lecture exacte, retour au bon objet ; contrat visuel applicable | R03–R06, R08–R09 | À FAIRE |
| Rubrique 5 et sources | Critères, preuves, provenance, sources de réalisation et détails de restitution intelligibles ; aucune information perdue | R06–R08, R24 (présentation) | À FAIRE |
| Continuité fonctionnelle | Consultation du bon contrat parmi plusieurs, modification ou nouvelle mission, reprise naturelle, ambiguïté réelle clarifiée par Nora ; pas de mutation en lecture | R11, R15, R19–R22, R29, R33 | À FAIRE ; inclut qualification C6 sélection explicite de révision |
| Réponses et activités | État durable, tour et activité concordants ; erreurs intelligibles, aucun faux succès, aucune confusion avec autorisation/dispatch | R12, R17 (préparation), R22–R23 | À FAIRE |
| Qualification intégrée | Qualifier les scénarios A/B/C/D sur candidat unique ; captures runtime, comparaison visuelle, non-régression socle, documentation et preuves ; observations naturelles reportables selon §3.3 | R28, R35 (impacts), ensemble du périmètre lot 1 | À FAIRE |

### 4.2 Frontière et critères de sortie

- Relire les frames Figma applicables (12.02, 12.04/12.04b, 12.05, 12.14, 12.15 et autres selon impact) et leurs versions actuelles avant intervention visuelle ; références historiques READY/C5 superseded. Aucun PNG ni frame non observés ne sont réputés relus.
- Exploiter les interfaces stabilisées au cycle 1 ; ne pas reconstruire le socle, ni introduire un parseur sémantique pour déduire la structure du texte. Adaptation du socle seulement si écart démontré et impacts qualifiés.
- Prouver plusieurs contrats simples et complexes, V1→V2 complète, reprise, consultation en lecture seule, affichage de sources et activités, refus/échec documentaire, absence de faux succès et non-duplication. Comparer les captures navigateur aux références visuelles pertinentes.
- Préserver les trois restitutions, l'instruction exacte, les six rubriques et l'autorité du Pilote. Aucun nouveau gate de qualification.
- OUT : anomalies de suivi des tentatives/refus/dispatch et autorité au point d'effet du macro-lot 2, refonte globale de Nora/Journal, nouvelles permissions ou effets externes hors mandat.
- Exit : candidat intégré, matrice des réserves avec preuves et limites, documentation synchronisée, Review Pack Full et handoff, revue ChatGPT et arbitrage Morris.

## 5. Couverture et frontières avec le macro-lot 2

Cette répartition affine la cartographie §10.1 du cadrage ; le registre N05 reste propriétaire des statuts. Toutes les réserves conservent leurs identifiants historiques.

| Réserves | Traitement / coordination | État de remédiation |
| --- | --- | --- |
| R01–R06 | Cycle 1 contenu et identité ; cycle 2 présentation | À FAIRE |
| R07, R10 | Cycle 1 contenu et preuve substituée ; cycle 2 intégration ; REAL N06/N07 | OPEN / PREUVE REAL DIFFÉRÉE |
| R08–R09 | Cycle 1 références, instruction, payload ; cycle 2 UX ; point d'effet coordonné macro-lot 2 | À FAIRE |
| R11–R12, R15, R23, R29, R33 | Cycle 1 socle et garanties ; cycle 2 continuité et activité | À FAIRE / NON-RÉGRESSION |
| R13 | Macro-lot 2 : inventaire Git dynamique, droits, rattachement ; dépendance à tracer dès cycle 1 | HORS PÉRIMÈTRE DIRECT |
| R14, R16 | SUPERSEDED ; préserver le parcours de remplacement et l'autorité | NON-RÉGRESSION |
| R17 | Cycle 1 fidélité minimale, cycle 2 préparation ; macro-lot 2 tentative/refus/dispatch | PARTAGE À TRAITER |
| R18–R22 | Cycle 1 chaîne documentaire et intégrité ; cycle 2 continuité contractuelle seulement | À FAIRE / LIMITÉ AU CONTRAT |
| R24 | Cycle 1 représentation/usage cognitif ; cycle 2 présentation ; macro-lot 2 enforcement | OPEN — PRÉALABLE N06 |
| R25–R27 | Macro-lot 2 : disponibilité, configuration, modes et tests d'autorité | HORS PÉRIMÈTRE DIRECT |
| R28 | Synchronisation documentaire de chaque cycle | À FAIRE |
| R30–R31, R34 | Macro-lot 2 : refus, rapprochement, concurrence, révocation, preuve Procura read-only | HORS PÉRIMÈTRE DIRECT |
| R32 | Cycle 1 cohérence éditoriale ; cycle 2 inspection ; macro-lot 2 mandat exact et point d'effet | PARTAGE À TRAITER |
| R35 | Transverse selon impact : ACL, confinement, Figma, cookies, CI ; pas de clôture historique | OPEN |

Aucune réserve n'est déclarée résolue par ce découpage. Une dépendance bloquante ou un risque nouveau doit être remonté au plus tôt, pas repoussé mécaniquement. Les limites REAL sont à arbitrer explicitement avant N06/N07, jamais déclarées prouvées par substitution. N01–N04 restent dans leur registre.

## 6. Suivi des preuves, gates et décisions

### 6.1 Checkpoints de réalisation

| Checkpoint | État initial | Preuve / décision attendue |
| --- | --- | --- |
| Cadrage fonctionnel publié | DOCUMENTED | e1f13f0a ; document de référence |
| Organisation en deux cycles | VALIDÉE | Morris, 07/12 |
| Validation du suivi | VALIDÉE | Morris, 07/12 ; v0.1 |
| Pré-check et contrat cycle 1 | RÉALISÉ | Deux contrats Critical SFIA v2.6 |
| GO cycle 1 | ACCORDÉ / CONSOMMÉ | Réalisation initiale et reprise corrective |
| Réalisation et preuves cycle 1 | REVU | Deux candidats et deux handoffs vérifiés §3.3 |
| Revue intermédiaire | ACCEPTÉ AVEC RÉSERVES | Morris valide passage au cycle 2 sur 8767c39a |
| Pré-check et contrat cycle 2 | À FINALISER | Candidat 8767c39a revu ; profil et mandat actualisés dans le contrat |
| GO cycle 2 | PASSAGE VALIDÉ / LANCEMENT NON CONSTATÉ | Morris demande le contrat ; exécution sous mandat borné à sa transmission |
| Réalisation et preuves cycle 2 | NOT STARTED | SHA, diff, tests, captures, Review Pack Full, handoff |
| Revue finale macro-lot 1 | ATTENDUE | Qualification intégrée, réserves et décision Morris |
| Macro-lot 2 puis N06 | NON AUTORISÉS PAR CE SUIVI | Contrats et GO distincts ; protections applicables établies |

### 6.2 Registre des preuves

| Cycle | SHA candidat / arbre | Handoff immuable | Tests déterministes / PG / SDK substitué | Nora naturel / navigateur | Revue et verdict |
| --- | --- | --- | --- | --- | --- |
| Cycle 1 initial | 3b4dc3dd / 088d9956 | 5810c705 | PARTIAL COVERAGE VERIFIED ; tests rapportés §3.3 | NOT RUN | NOT READY, repris |
| Cycle 1 reprise | 8767c39a / 1e836d28 | 4211d75a | PARTIAL COVERAGE VERIFIED ; tests rapportés §3.3 | DEFERRED / NOT RUN | READY WITH RESERVES — accepté Morris |
| Cycle 2 | NON PRODUIT | NON PRODUIT | NOT RUN | NOT RUN | NON REVU |

Lors des revues, renseigner commandes, résultats, échecs et limites, références de captures, SHA exact, branche/base, environnement et dataset, portée de preuve et réserves. Les résultats rapportés sont distingués des vérifications indépendantes ; déterministe, navigateur, Nora LIVE et Cursor LIVE ne sont pas équivalents. Double publication à chaque cycle technique : candidat source complet sur branche projet explicitement autorisée et Review Handoff mono-fichier distinct ; référence immuable et concordance code testé/publié. Pas de pourcentage de progression arbitraire. Le handoff de chaque cycle est référencé à son SHA immuable (pas uniquement latest).

### 6.3 Points ouverts à qualifier avant contrat ou lancement

| Point | Échéance / propriétaire | État |
| --- | --- | --- |
| Représentation sources de réalisation et dépendances R24 dans l'existant | Tableau facultatif volets.realizationSources disponible ; interface UI à raccorder cycle 2 ; opposabilité macro-lot 2 | PARTIAL / R24 OPEN |
| Consommateurs SDK/handoff/productions, composition Nora/Studio | Composition corrigée, trois restitutions conservées ; preuves de réalisation et autorité macro-lot 2 | PARTIAL |
| Interfaces, fichiers, blast radius, couverture tests, mandat et environnement isolé | Pré-check cycle 1 ; actualiser au cycle 2 | OPEN |
| Contrat visuel et frames Figma applicables | Compatibilité du cycle 1 si impact ; avant implémentation visuelle du cycle 2 | OPEN |
| Branche/base exactes et profil Critical du cycle 1 | Réalisation et reprise Critical, Git vérifié | REVU |
| Protections R24/Git et limites REAL R07/R10 | Coordination macro-lot 2 et gate avant N06 ; Morris | OPEN |

## 7. Règles de maintenance

ChatGPT tient ce suivi lors des revues, à partir des preuves Git et des décisions Morris, sous mandat documentaire applicable. Les GO de création et de mise à jour ne constituent pas un mandat permanent d'écriture. Cursor synchronise les documents techniques de son cycle et fournit les preuves, sans modifier ce suivi indépendant sauf mandat explicite. Aucun suivi asynchrone ou automatique n'est mis en place.

À chaque reprise : vérifier repo/ref/HEAD/base et Roadmap ; lire le cadrage, ce suivi et le handoff exact ; qualifier les écarts ; mettre à jour le statut des travaux, preuves, risques, réserves, décisions et prochaine action. Conserver les checkpoints datés ; ne pas réécrire les preuves historiques. Chaque mise à jour documentaire autorisée donne lieu à diff, SHA et relecture distante. Une décision structurante requiert un arbitrage distinct ; ne pas utiliser le suivi pour changer la doctrine ou autoriser une exécution.

États de suivi : À INSTRUIRE, À FAIRE, EN COURS (lancement constaté), BLOQUÉ, REVUE ATTENDUE, REVU, RÉSERVE OUVERTE, RÉSERVE ACCEPTÉE PAR MORRIS, RÉSOLUE AVEC PREUVE. Les statuts de maturité SEF restent distincts. Aucune clôture, PR, merge, promotion, ADOPTED, intervention DEV/RECETTE ou effet métier implicite.

## 8. Journal des checkpoints

| Date | Événement / décision | Référence | Suite |
| --- | --- | --- | --- |
| 06/12/2026 | N05 reçu avec réserves ; remédiation avant N06 | Rapport N05 / Roadmap | Cadrer les corrections |
| 07/12/2026 | Deux macro-lots ; arbitrages du lot 1, dont transmission intégrale et chaîne documentaire Git | Cadrage publié e1f13f0a | Organiser la réalisation |
| 07/12/2026 | Morris accepte le principe de deux cycles : A+B+socle technique C, puis reste C+D | Présent suivi, organisation à relire | Préparer le contrat du cycle 1 après revue |
| 07/12/2026 | Création demandée du document de suivi au même emplacement que le cadrage | Mandat documentaire mono-fichier ; SHA de publication à constater dans Git | Relecture et validation Morris |

| 07/12/2026 | Réalisation initiale cycle 1, revue NOT READY | 3b4dc3dd / 5810c705 | Reprise ciblée |
| 07/12/2026 | Morris autorise le report proportionné des preuves naturelles ; reprise publiée et revue READY WITH RESERVES | 8767c39a / 4211d75a | Réserves transférées selon §3.3 |
| 07/12/2026 | Morris accepte le cycle 1 avec réserves, valide la trajectoire cycle 2 et demande cette mise à jour mono-fichier puis le contrat | Présent checkpoint v0.2 | Préparation cycle 2 |

**Prochaine action :** préparer un seul contrat Cursor SFIA v2.6 du cycle 2 sur 8767c39a. Lire ce suivi v0.2 depuis sa référence documentaire distincte, sans merge ni cherry-pick du suivi dans la branche technique. Lancement non constaté. Aucun GO macro-lot 2, N06 ou promotion.
