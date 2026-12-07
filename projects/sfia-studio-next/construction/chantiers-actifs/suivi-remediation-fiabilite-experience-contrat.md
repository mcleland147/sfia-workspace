# SFIA Studio Next — Suivi du macro-lot de fiabilité et d'expérience du contrat

| Champ | Valeur |
| --- | --- |
| Date / version | 07 décembre 2026 — v0.4, revue aa24112b, arbitrage axe D et finalisation A/B/C autorisée |
| Nature | Suivi opérationnel vivant D1, non normatif, sur branche candidate ; ne remplace ni le cadrage, ni la Roadmap, ni le registre N05, ni le contrat Cursor |
| Autorités | Morris arbitre et valide ; ChatGPT prépare, revoit et tient le suivi ; Cursor réalise et apporte les preuves |
| Mandat initial | Morris demande la création directe sur Git d'un document de suivi au même emplacement que le cadrage ; création et publication mono-fichier sur la branche documentaire existante ; relecture Morris attendue |
| Organisation | Deux cycles successifs dans un macro-lot unique, avec revue intermédiaire et qualification finale commune ; organisation validée Morris le 07/12 ; reprise corrective du cycle 1 intégrée |
| État courant | CYCLE 1 ACCEPTÉ AVEC RÉSERVES / CYCLE 2 ET CORRECTIFS REVUS / QUALIFICATION DEV PARTIELLE / MACRO-LOT 1 OPEN — FINALISATION A/B/C AUTORISÉE / AXE D REPORTÉ |
| Programme | N05 ACCEPTED WITH RESERVES ; N06–N08 NOT RUN ; N06 NOT AUTHORIZED ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED |
| Prochain jalon | Finaliser A/B/C depuis aa24112b, build, double publication, livraison DEV sous GO Morris puis retests ; résultat du contrat non reçu |

## Checkpoint courant — 07/12/2026

**Trajectoire Morris du 07/12/2026 :** finalisation A/B/C et livraison DEV du macro-lot 1 → qualification et réception Morris → macro-lot 2 « Disponibilité et autorité de réalisation » → chantier transverse dédié à la restitution conversationnelle Nora / Studio → poursuite de la qualification intégrée selon les gates Morris. Aucun GO N06, merge, promotion ou adoption induit. Le chantier conversationnel est **KNOWN GAP — DEFERRED BY MORRIS / NO BUILD GO** ; le report n'est ni une correction ni une acceptation.

Références : [cadrage du macro-lot 1](cadrage-remediation-fiabilite-experience-contrat.md) ; [suivi du macro-lot 1](suivi-remediation-fiabilite-experience-contrat.md) ; [cadrage initial du macro-lot 2](cadrage-remediation-disponibilite-autorite-realisation.md) ; [trajectoire globale ML5/N05](suivi-realisation-gouvernee-et-resultats-ml5.md).

Le dernier contrat A/B/C a été préparé avec GO Morris de livraison DEV ; pas de rapport d'exécution reçu à cette consolidation. Le HEAD technique reste aa24112b et le handoff 867a2d68 à la vérification distante. Pas de nouveau claim runtime.

## 1. Objet et références

Ce macro-lot doit permettre au Pilote d'obtenir, consulter et faire évoluer naturellement avec Nora un contrat d'exécution complet, cohérent, techniquement exploitable, lisible et fidèle aux faits applicatifs, avec des sources Git pertinentes rendues accessibles à Cursor. Le second macro-lot de remédiation N05, « Disponibilité et autorité de réalisation », demeure distinct.

Le [cadrage de référence](cadrage-remediation-fiabilite-experience-contrat.md) porte les sept sujets, les arbitrages Morris, les limites et la cartographie des 35 réserves N05. Référence immuable : commit [e1f13f0a](https://github.com/mcleland147/sfia-workspace/commit/e1f13f0aed3eed80f75ec5e66702a1bd2704d278), blob 855e7ba1b33a18ae3dc9287c90cf98218a061708. Le présent suivi précise son organisation d'exécution : deux cycles successifs, reprises correctives et qualification intégrée. Le cadrage v0.2 et le checkpoint courant de ce suivi portent l'arbitrage Morris postérieur sur le sujet conversationnel. Les exigences de fond et les arbitrages du cadrage sont conservés ; aucune nouvelle spécification produit ni décision d'architecture n'est induite.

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
| Branche documentaire : docs/next-n05-qualification-consolidated | 62139df0ac75c22e68c2b24c7d0c8b5453179dba — base de cette consolidation ; HEAD publié à constater dans Git |
| Branche de réalisation | fix/next-contract-reliability-experience — HEAD aa24112b81ceb8a0d978cb02ed8b76b233e89721 ; base initiale aa467df5 ; base du dernier mandat aa24112b |
| Candidat cycle 1 | 8767c39ae39c7244a3adf2c8d88965d6330d70b0 — accepté avec réserves ; non mergé |
| Candidat cycle 2 | 71cf03cf ; finalisation DEV 8180a721 ; correctif après qualification aa24112b (publié, non servi) |

État local/processus/DB NON OBSERVÉS directement par ChatGPT ; RECETTE :3200 d7308336 et DEV :3100 8180a721, build TDo1EShahf-uUA7U2Rbd7, schéma 032, selon handoff final. Captures authentifiées DEV fournies ensuite par Morris ; leur inspection ne vérifie pas indépendamment le SHA servi ni la DB. Préserver les deux lanes, les données existantes (notamment Procura) et l'historique. Aucun cutover, reset, migration ou changement d'environnement autorisé par ce suivi. Un candidat documentaire n'est pas une baseline intégrée.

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
| État | CANDIDATS ET CORRECTIF REVUS — qualification DEV partielle ; finalisation A/B/C et livraison DEV autorisées ; axe D différé |
| Profil SFIA | Cycle 2 réalisé ; finalisation et correctifs Critical ; dernier mandat Critical avec build et livraison DEV |
| Base / branche | Cycle 2 depuis 8767c39a ; dernier mandat depuis aa24112b ; fix/next-contract-reliability-experience ; suivi lu à sa référence documentaire distincte |
| Rapport | Review Pack Full ; Review Handoff required / publish-in-cycle, L3 borné |
| Résultat attendu | Parcours de préparation/consultation/révision, contrat intégral lisible, identité et historique cohérents ; non-régression des acquis d'activité ; restitution conversationnelle transverse différée |
| Gate de sortie | Qualification intégrée, correction des écarts constatés, revue ChatGPT puis décision Morris ; NON ATTEINT ; pas de GO N06 induit |

### 4.1 Registre de travaux

| Travail | Périmètre et résultat | Réserves liées | État initial |
| --- | --- | --- | --- |
| Fidélité documentaire résiduelle | Corriger couverture/plages/notes/métriques après réduction effective du payload D4 ; qualifier budget et limites d'accès locaux | R08, R18 | CORRECTED — preuve PG ; enveloppe minimale/budget et accès distant non établi restent des limites |
| Registre et identité | Hiérarchie intervention/contrat/version/tentative ; titres lisibles et répétitions supprimées sans renommer les historiques | R01–R03 | IMPLEMENTED / PARTIAL — substitution générique supprimée sur aa24112b ; nommage naturel à retester |
| Visionneuse | Six rubriques, espacements, listes et sous-sections ; contenu long, lecture exacte, retour au bon objet ; contrat visuel applicable | R03–R06, R08–R09 | IMPLEMENTED / PARTIAL — SafeMarkdown sur rubriques ; rendu effectif et structure à qualifier sur DEV |
| Rubrique 5 et sources | Critères, preuves, provenance, sources de réalisation et détails de restitution intelligibles ; aucune information perdue | R06–R08, R24 (présentation) | PARTIAL — détails techniques regroupés ; audit de fond encore requis ; naturel documentaire à jouer |
| Continuité fonctionnelle | Consultation du bon contrat parmi plusieurs, modification ou nouvelle mission, reprise naturelle, ambiguïté réelle clarifiée par Nora ; pas de mutation en lecture | R11, R15, R19–R22, R29, R33 | PARTIAL COVERAGE VERIFIED — id→clé couvert ; découverte/lecture ciblée et unchanged_applicable à finaliser ; retest naturel requis |
| Réponses et activités | État durable, tour et activité concordants ; erreurs intelligibles, aucun faux succès, aucune confusion avec autorisation/dispatch | R12, R17 (préparation), R22–R23 | KNOWN GAP — DEFERRED BY MORRIS ; corrections aa24112b conservées, non-régression uniquement ; chantier dédié après lots 1 et 2 |
| Qualification intégrée | Qualifier les scénarios A/B/C/D sur candidat unique ; captures runtime, comparaison visuelle, non-régression socle, documentation et preuves ; observations naturelles reportables selon §3.3 | R28, R35 (impacts), ensemble du périmètre lot 1 | PARTIAL — retests A/B/C après livraison DEV ; report D explicite sans clôture |

### 4.2 Frontière et critères de sortie

- Relire les frames Figma applicables (12.02, 12.04/12.04b, 12.05, 12.14, 12.15 et autres selon impact) et leurs versions actuelles avant intervention visuelle ; références historiques READY/C5 superseded. Aucun PNG ni frame non observés ne sont réputés relus.
- Exploiter les interfaces stabilisées au cycle 1 ; ne pas reconstruire le socle, ni introduire un parseur sémantique pour déduire la structure du texte. Adaptation du socle seulement si écart démontré et impacts qualifiés.
- Prouver plusieurs contrats simples et complexes, V1→V2 complète, reprise, consultation en lecture seule, affichage de sources et activités, refus/échec documentaire, absence de faux succès et non-duplication. Comparer les captures navigateur aux références visuelles pertinentes.
- Préserver les trois restitutions, l'instruction exacte, les six rubriques et l'autorité du Pilote. Aucun nouveau gate de qualification.
- OUT : anomalies de suivi des tentatives/refus/dispatch et autorité au point d'effet du macro-lot 2, refonte globale de Nora/Journal, nouvelles permissions ou effets externes hors mandat.
- Exit : candidat intégré, matrice des réserves avec preuves et limites, documentation synchronisée, Review Pack Full et handoff, revue ChatGPT et arbitrage Morris.

### 4.3 Checkpoint cycle 2 et finalisation DEV — 07/12/2026

| Exécution | Candidat immuable | Handoff immuable | Revue |
| --- | --- | --- | --- |
| Cycle 2 | [71cf03cf631db259ba6d8caa41778bb3d1804d12](https://github.com/mcleland147/sfia-workspace/commit/71cf03cf631db259ba6d8caa41778bb3d1804d12) | [6064171082dbcd10cc41d6edab44c7a3cdbc983f](https://github.com/mcleland147/sfia-workspace/blob/6064171082dbcd10cc41d6edab44c7a3cdbc983f/sfia-review-handoff/latest-chatgpt-review.md) | CANDIDATE REVIEWED WITH RESERVES — finalisation et qualification DEV recommandées |
| Finalisation | [8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737](https://github.com/mcleland147/sfia-workspace/commit/8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737) | [b5bec746dc16c01b69642b1fa7a3b570f97040c1](https://github.com/mcleland147/sfia-workspace/blob/b5bec746dc16c01b69642b1fa7a3b570f97040c1/sfia-review-handoff/latest-chatgpt-review.md) | READY FOR MORRIS DEV QUALIFICATION — WITH RESERVES |

Double publication vérifiée lors des revues ; cycle 2 : 9 fichiers +87/-22, finalisation : 5 fichiers +129/-25. Candidat final : arbre ed570a5185b1450e15e3ad31323bd635928fb317 ; web c69be5af009ab485329e793ce7ab7a46dd3b8848 ; web/src 57bbd7866caa23eb89e296ae10520a9a656d0f7b. Cycle 2 : 21 tests PASS rapportés ; finalisation : typecheck CI, 52 PASS, build Next PASS rapportés. Badge désormais fondé sur nora.objective ; deux limites restantes à la revue : fallback Terminé sans terminal, résultat cognitif pouvant précéder l'écriture applicative. C6 : révision 2 résolue malgré focus 3 selon trace ; condition de publication UNQUALIFIED ; test maintenu en échec. Cause et légitimité de cette condition à instruire au macro-lot 2, pas de suppression de protection.

DEV :3100 rapporté servi au SHA 8180a721, PID 48688, build TDo1EShahf-uUA7U2Rbd7, sfia_next_dev port 5433, marqueur 032 ; Nora/Cursor LIVE configurés, login 200, portefeuille sans session 401. Rollback rapporté : ancien worktree sfia-wt-next-contract-readiness-20261206, build GjCl8X5La9zB_2Rgl2eFk, configuration DEV préservée. RECETTE :3200 rapportée inchangée, PID 49313, build 9wEaE4oJwCrvn1ofMhYSS, d7308336. Aucun reset. NO RELEASE. Pas de réexécution des tests ni inspection directe des processus/DB par ChatGPT. Fixture 12.02 inspectée à 1680×970 selon Cursor ; fixture 12.04 ne représente pas l'arbre réel. Figma vivant non relu, comparaison géométrique non établie. La DA et la disposition générale sont jugées satisfaisantes par Morris ; le défaut principal est la structuration du contenu, pas une refonte Figma.

### 4.4 Qualification utilisateur DEV — tests 1 à 4

Source : échanges Morris/ChatGPT du 07/12, captures et archives fournies lors de la session de qualification, projet affiché DictNominal… ; observations rattachées au candidat DEV rapporté 8180a721. Les captures ne sont pas publiées dans Git par ce mandat. Les identifiants du projet, empreintes, états DB et paramètres natifs des appels ne sont pas vérifiés directement ; pas de preuve de dispatch. Les résultats ci-dessous consolident les revues précédentes, sans transformer une hypothèse en cause établie.

| Scénario | Résultat observé / niveau | Réserve / prochaine preuve |
| --- | --- | --- |
| 1 — Première production | 1 intervention « Vérification des habilitations », 1 contrat, V1, aucune tentative visible ; titre métier concis, matérialisation et consultation Travail/Exécution observées ; PASS avec réserves | Projet réellement neuf non démontré par les captures seules. Titre du contrat identique au titre intervention, substitution générique dans registre ; activité incohérente. |
| 2 — Qualité du contrat | V1 : objectif, démarche/périmètre, limites, entrées/sorties, refus motivé, dates limites, date d'évaluation contrôlée, données invalides, tests et documentation ; comportement de production satisfaisant sur ce cas | PARTIAL : refus par défaut est une proposition métier à apprécier ; sous-titres collés, listes absentes, rubrique 4 redondante, rubrique 5 fond ET forme insatisfaisants, texte dense. Pas de conformité Figma déclarée. |
| 3 — Révision V1/V2 | 1 intervention, 1 contrat, 2 versions (V2 actuelle, V1 historique) ; date de début de validité et README intégrés ; versionnement visible PASS | PARTIAL : structure objectif/démarche/limites perdue ou dispersée ; motif exploitable du refus, données invalides, tests correspondants et certaines exclusions moins explicites ou absents de l'instruction. Certaines précisions peuvent rester ailleurs dans le contrat : comparaison intégrale nécessaire. Titre changé en « Composant autonome de vérification des habilitations » malgré consigne de stabilité ; activité incohérente. |
| 4a — Nouvelle mission | Contrôles périodiques : 2 interventions, 2 contrats, 3 versions ; premier contrat préservé dans le registre ; PASS sur la création distincte | Second contrat titre identique à intervention « Statut des contrôles périodiques » ; générique affiché ; instruction pertinente (date d'évaluation, API, statuts, bornes, données invalides, tests/README) mais basique et peu structurée. |
| 4b — Retour vers premier contrat | Demande explicite d'ajouter le motif du refus au contrat d'habilitations ; Nora identifie le sujet, annonce la complétion, Studio affiche « Contrat non enregistré. Rattachement contractuel ambigu — aucune création. » Visionneuse reste sur contrôles périodiques V1. | FAIL continuité, protection anti-mauvais rattachement à conserver ; pas d'écriture attestée par l'interface, aucune vérification DB indépendante. |
| 4c — Clarification | Morris précise premier contrat, V2, habilitations, pas contrôles périodiques ; Nora confirme précisément puis même refus. | FAIL reproductible : clarification ne débloque pas ; pas de troisième demande artificielle. Contradiction réponse et état de l'opération. Bloquant réception lot 1. |
| 5 — Git sans push | PARTIELLEMENT OBSERVÉ sur les contrats : exclusion de publication, obligation commune de productions, destination absente et message de mandat Git non applicable coexistent | Session dédiée non jouée ; traiter la clarté éditoriale ici, autorité effective au macro-lot 2. |
| 6 — Proactivité documentaire | NON JOUÉ | Morris préfère un projet disposant de documentation en DEV/RECETTE ; publication métier sous autorisation distincte, pas de preuve anticipée. |
| 7 — Fidélité des activités | ANOMALIE OBSERVÉE sur V1 et V2 : issue COMPLETE, orientation terminée, production/validation En cours, annonce CURRENT et contrat DONE ; historique global Terminé. Échecs 4b/4c affichés avec badge vert et issue COMPLETE. | FAIL cohérence des étapes et du résultat conversationnel ; distinguer fin cognitive, résultat applicatif, étape et état global ; aucune clôture fictive. |
| 8 — UX / Figma | PARTIELLEMENT OBSERVÉ : Morris accepte DA et rubriques 1/2 sur le fond, instruction améliorée, mais rejette mise en forme et contenu rubrique 5 | Pas de comparaison Figma formelle ; retours à la ligne, espaces, puces et sous-titres à traiter réellement dans le contenu et le rendu. |

**Retour explicite Morris :** le nom de l'intervention convient. « Mandat de cette intervention » ne convient pas s'il s'agit d'un générique. Il veut une présentation professionnelle (paragraphes, sous-titres, deux-points, listes à puces, espaces entre sections) dans les rubriques et l'instruction, sans changer la DA. Rubrique 4 : revoir les redondances et l'utilité. Rubrique 5 : reprendre le fond, pas uniquement la forme. Nora doit préserver la qualité et les exigences pertinentes lors d'un enrichissement sans template figé ; la qualité ne doit pas régresser aléatoirement. Prudence du refus de rattachement appréciée et à maintenir. Nora doit être la seule interlocutrice conversationnelle, synthétisant les résultats applicatifs réels plutôt que juxtaposer son annonce de succès et un refus Studio ; principe transverse, réalisation bornée au parcours concerné et aux interfaces partagées nécessaires, pas de refonte globale.

### 4.5 Diagnostic et correctif intégré — préparation demandée par Morris

Code inspecté au candidat 8180a721 :

- `web/src/components/figma/CursorRealizationSurface.tsx` / présentation : « Mandat de cette intervention » est un fallback d'affichage lorsque titres identiques ; ne pas confondre avec une production de Nora.
- `ContractViewer.tsx` 241 : restitution des rubriques dans un paragraphe via presentPilotProse ; SafeMarkdown existe pour l'instruction. Corriger le contenu produit et sa conservation/rendu, pas seulement la CSS.
- `service.ts` 1748–1773 : un contrat courant fournit son instruction, plusieurs fournissent seulement clés/IDs/versions/statuts/empreintes des trois premiers sans titre ; ne pas conclure que cette limite est la cause unique.
- `cursor-contract-production-tool.ts` 58–63 : contractKey, contractId et autres refs facultatifs ; `service.ts` 2155–2202 transmet les références du tool ; `nora-contract-bridge.ts` 480–506 résout d'abord contractKey et peut refuser un rattachement ambigu ; `realization-continuity.ts` 644–692 vérifie clé, projet et Pilote, ou recherche les clés de la préparation. **Hypothèse à vérifier :** Nora comprend le référent métier mais n'émet pas la bonne référence structurée, ou celle-ci n'est pas consommée correctement ; vérifier tool args admis, mapping, références disponibles, lecture du corps et choix du contrat/version, sans inventer la cause runtime ni supposer que l'ajout de titres suffira.
- `service.ts` 2013, 2074–2077, 2149, 2383–2400 : réponse cognitive et événement terminal sont établis avant l'issue de certaines matérialisations ; examiner l'ordre réel, l'admission durable, la réponse persistée et les projections. Nora doit disposer des faits de résultat avant d'affirmer un succès. Ne pas imposer un second appel IA systématique ni un réécrivain Studio ; réutiliser les mécanismes natifs, préserver budgets, reprise et fencing.
- `restitution-obligations.ts`, `restitution-format.ts`, `technical-contract.ts`, consommateurs SDK/D8 : obligation commune, formats, métadonnées et autorité à distinguer ; aucune réduction arbitraire des protections ou obligations applicables. R24, publicationOps/autorité et collecte réelle restent macro-lot 2.

Correctif cohérent proposé (suite à la demande Morris de consolider et préparer un contrat, pas un GO d'exécution) :

| Axe | Résultat attendu / preuve de sortie |
| --- | --- |
| A — Rattachement et continuité | Nora découvre/relit le contrat exact parmi plusieurs, transmet référence propriétaire ; clarification naturelle débloque ; contrôle Studio d'identité/version/propriété/fencing maintenu ; V3 sur le premier seulement, second intact ; vrais cas ambigus et clés invalides refusés, pas de création parasite. Vérifier cause avant solution. |
| B — Production et révision | Titres métier distincts selon responsabilité, stabilité justifiée ; supprimer substitution générique sans inventer un titre ; Nora conserve exigences, précision et structure pertinente lors d'un enrichissement, liberté des sections ; preuves naturelles retestées par Morris. |
| C — Présentation et contenu | Sous-titres/paragraphes/listes/espaces réellement rendus, rubrique 4 rationalisée, rubrique 5 auditée information par information (critères, preuves, sources, trois restitutions, détails techniques, permissions) ; lecture progressive et contenu canonique intégral maintenu ; aucune nouvelle DA ou interprétation linguistique Studio. |
| D — Restitution Nora et activité | Résultat applicatif réel disponible pour réponse finale Nora cohérente, demande de clarification si besoin ; aucune annonce de succès sans fait enregistré ; badges et étapes concordants, pas de faux achèvement ; échecs et reprise sans double effet. Diagnostic de portée transverse et correction des interfaces nécessaires, STOP si pivot architectural. |
| Intégration et qualification | Un candidat, tests proportionnés sur chemin natif et négatifs, compatibilité historique et transmission intégrale, code/doc synchronisés, double publication Git, retests utilisateur ciblés. Preuves cognitives difficiles reportables, pas de nouveau harness. |

Frontière : conserver protections, D7 unique, pas de gate cognitif/documentaire, pas de moteur parallèle, aucune publication métier/dispatch LIVE, aucun nouveau modèle/migration/autorité sans arbitrage. Macro-lot 2 : accès multi-dépôts, C6 UNQUALIFIED et cinq échecs de restitution, publicationOps/droits, R24, reprises de transmission et dispatch au point d'effet. Les tests 5–8 restent à compléter suivant résultats du correctif ; ne pas considérer les quatre premiers tous PASS. Aucune réception macro-lot 1, N06 ou promotion. Préparer contrat SFIA v2.6 sur 8180a721, puis GO Morris de lancement distinct ; intervention DEV ultérieure uniquement sous mandat borné.

### 4.6 Revue du correctif après qualification DEV et décision Morris

[candidat aa24112b](https://github.com/mcleland147/sfia-workspace/commit/aa24112b81ceb8a0d978cb02ed8b76b233e89721) (parent 8180a721), [handoff 867a2d68](https://github.com/mcleland147/sfia-workspace/blob/867a2d681d5b873f2be2e7d8446d3a8aa74c478d/sfia-review-handoff/latest-chatgpt-review.md) (parent b5bec746, blob fd1596b930fdc7c1078c57b593dcbbdd958162da). Arbre 5542307d4973857340609d423c481bb80eb8b7b5 ; web b168c7b2000827f016b37b95abe685369c9fb4a4 ; web/src 2d90825dc0822cdcce6f4b76e89b37c613616b6a. Double publication vérifiée. Diff 16 fichiers +375/-54 (correction du premier décompte de revue). Cursor READY WITH RESERVES ; ChatGPT PARTIAL DELIVERY — CORRECTIF COMPLÉMENTAIRE REQUIS. 64 tests ciblés, typecheck CI et diff-check rapportés PASS ; next build et captures non exécutés ; pas de bascule DEV.

| Axe | Acquis / constat | Suite décidée |
| --- | --- | --- |
| A | contractId valide résolu en contractKey, contrôles Pilote/projet, références incompatibles et absence de référence refusées ; tests PG de mutation ciblée. Les arguments LIVE des deux refus ne sont pas relus. Contexte enrichi à 24 contrats courants avec titres, mais lecture intégrale ciblée non établie ; unchanged_applicable ne réutilise pas la résolution id. | Finaliser découverte au-delà de la liste, lecture autorisée de version complète, résolution commune id/clé et unchanged_applicable ; prouver absence de mutation et non-duplication, versions et protections. |
| B | Consignes titre, structure et conservation des exigences renforcées ; pas de preuve naturelle sur le candidat. | Raccorder lecture de référence à la conduite cognitive ; retester V1/V2/V3, précision et structure sans template imposé. |
| C | Suppression « Mandat de cette intervention », SafeMarkdown dans les rubriques, listes et détail canonique rubrique 4, détails techniques rubrique 5. Pas de changement des obligations canoniques ni d'audit complet du fond. | Audit information par information (producteur, consommateur, utilité, applicabilité, redondance, protection) ; rationalisation compatible, conservation des trois restitutions, empreintes et formats ; STOP pour évolution structurante. Captures/retours Morris. |
| D | Corrélation annonce/résultat contract-prepare, refus ambigu LIMITED, versionWritten: false ; résultat de matérialisation encore postérieur à la réponse Nora ; certains refus précoces non corrélés. | NO GO. Morris reporte la restitution conversationnelle ET la reprise des projections d'activité dans ce mandat. Conserver les acquis et leur non-régression, tracer les anomalies. |

### 4.7 Dernier mandat et prochaine qualification

Morris approuve la finalisation A/B/C sur aa24112b et la mise à disposition DEV dans le même cycle : profil Critical, tests, build Next, publication source complète, Review Pack Full, handoff requis, bascule contrôlée et rollback ; aucune mutation RECETTE. Contrat préparé, résultat non reçu, lancement non vérifié indépendamment. DEV rapporté 8180a721 / TDo1EShahf-uUA7U2Rbd7 / sfia_next_dev / schéma 032, RECETTE d7308336 / 9wEaE4oJwCrvn1ofMhYSS. Les processus et données locales restent NON OBSERVÉS directement.

Retests ciblés après livraison : reprendre le projet des habilitations et contrôles périodiques, identifier le premier contrat sans imposer d'id dans la demande ; V3 seulement si nécessaire ou unchanged_applicable sans nouvelle version ; V1/V2 et second contrat intacts. Comparer les exigences et la qualité rédactionnelle ; nouvelle production pour le titre et la structure ; rubriques 2/4/5 et instruction ; non-régression des activités et protections. Proactivité documentaire sur projet documenté à compléter. Aucune exécution Cursor LIVE ni publication métier REAL.

**Report explicite :** **Trajectoire Morris du 07/12/2026 :** finalisation A/B/C et livraison DEV du macro-lot 1 → qualification et réception Morris → macro-lot 2 « Disponibilité et autorité de réalisation » → chantier transverse dédié à la restitution conversationnelle Nora / Studio → poursuite de la qualification intégrée selon les gates Morris. Aucun GO N06, merge, promotion ou adoption induit. Le chantier conversationnel est **KNOWN GAP — DEFERRED BY MORRIS / NO BUILD GO** ; le report n'est ni une correction ni une acceptation.

Le mécanisme existant cognitiveContinueFromFacts() utilisé après certaines opérations documentaires est une piste de capitalisation, pas une architecture retenue ; option B discutée mais non autorisée. Le futur chantier devra examiner les résultats réels, la synthèse par Nora, la finalisation/streaming, l'admission, la reprise, l'idempotence, le budget et les activités de façon transverse ; pas de moteur Studio réécrivant la réponse. Les anomalies actuelles restent ouvertes. Les contrôles d'autorité et les états factuels des tentatives restent nécessaires dans le macro-lot 2. Ne pas utiliser le report pour affaiblir une protection ni déclarer N06 autorisé.

## 5. Couverture et frontières avec le macro-lot 2

Cette répartition affine la cartographie §10.1 du cadrage ; le registre N05 reste propriétaire des statuts. Toutes les réserves conservent leurs identifiants historiques.

| Réserves | Traitement / coordination | État de remédiation |
| --- | --- | --- |
| R01–R06 | Cycle 1 contenu et identité ; cycle 2 présentation ; correctifs aa24112b et finalisation | PARTIAL — retests et audit de fond |
| R07, R10 | Cycle 1 contenu et preuve substituée ; cycle 2 intégration ; REAL N06/N07 | OPEN / PREUVE REAL DIFFÉRÉE |
| R08–R09 | Cycle 1 références, instruction, payload ; cycle 2 UX ; point d'effet coordonné macro-lot 2 | À FAIRE |
| R11–R12, R15, R23, R29, R33 | Continuité/intégrité A/B ; non-régression des activités ; reliquats conversationnels au chantier transverse | PARTIAL / R12 et reliquats D DEFERRED |
| R13 | Macro-lot 2 : inventaire Git dynamique, droits, rattachement ; dépendance à tracer dès cycle 1 | HORS PÉRIMÈTRE DIRECT |
| R14, R16 | SUPERSEDED ; préserver le parcours de remplacement et l'autorité | NON-RÉGRESSION |
| R17 | Préparation et faits applicatifs ; macro-lot 2 tentative/refus/dispatch ; synthèse conversationnelle différée | PARTAGE À TRAITER |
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
| Pré-check et contrat cycle 2 | RÉALISÉ | Candidat 8767c39a ; réalisation et finalisation publiées |
| GO cycle 2 | CONSOMMÉ | Réalisation et finalisation DEV §4.3 |
| Réalisation et preuves cycle 2 | REVU AVEC RÉSERVES | 71cf03cf et 8180a721 ; handoffs §4.3 |
| Qualification utilisateur et correctif | PARTIAL — aa24112b REVU | Tests 1–4 et constats §4.4–4.6 |
| Finalisation A/B/C et livraison DEV | GO MORRIS / RÉSULTAT NON REÇU | §4.7, base aa24112b ; aucun GO D |
| Chantier conversationnel transverse | DEFERRED BY MORRIS / NO BUILD GO | Après les deux macro-lots N05 ; cadrage et mandat distincts |
| Revue finale macro-lot 1 | ATTENDUE | Retests, réserves et décision Morris |
| Macro-lot 2, chantier conversationnel, puis poursuite qualification | NON AUTORISÉS PAR CE SUIVI | Contrats et GO distincts ; protections applicables établies |

### 6.2 Registre des preuves

| Cycle | SHA candidat / arbre | Handoff immuable | Tests déterministes / PG / SDK substitué | Nora naturel / navigateur | Revue et verdict |
| --- | --- | --- | --- | --- | --- |
| Cycle 1 initial | 3b4dc3dd / 088d9956 | 5810c705 | PARTIAL COVERAGE VERIFIED ; tests rapportés §3.3 | NOT RUN | NOT READY, repris |
| Cycle 1 reprise | 8767c39a / 1e836d28 | 4211d75a | PARTIAL COVERAGE VERIFIED ; tests rapportés §3.3 | DEFERRED / NOT RUN | READY WITH RESERVES — accepté Morris |
| Cycle 2 | 71cf03cf / 5077e2be | 60641710 | 21 PASS rapportés | Figma/runtime non comparés | REVU AVEC RÉSERVES |
| Finalisation cycle 2 / DEV | 8180a721 / ed570a51 | b5bec746 | 52 PASS, build PASS rapportés | Captures synthétiques ; qualification utilisateur partielle §4.4 | READY FOR MORRIS DEV QUALIFICATION WITH RESERVES |
| Correctif après qualification | aa24112b / 5542307d | 867a2d68 | 64 PASS, typecheck PASS rapportés ; build NOT RUN | NOT RUN sur ce candidat | PARTIAL DELIVERY — CORRECTIF COMPLÉMENTAIRE REQUIS |
| Finalisation A/B/C / DEV | À PRODUIRE | À PRODUIRE | Résultat non reçu | Retests après livraison | GO Morris ; revue attendue |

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

| 07/12/2026 | Cycle 2 et finalisation DEV publiés et revus | 71cf03cf / 60641710 ; 8180a721 / b5bec746 | Qualification utilisateur |
| 07/12/2026 | Tests 1–4 et observations transverses ; Morris demande consolidation Git et préparation du correctif | §4.4–4.5 ; checkpoint v0.3 | Contrat correctif intégré à préparer |

| 07/12/2026 | Correctif après qualification publié et revu | aa24112b / 867a2d68 | Finalisation résiduelle A/B/C |
| 07/12/2026 | Morris reporte axe D après les deux macro-lots ; GO finalisation A/B/C + build/publication/livraison DEV | §4.6–4.7 | Résultat Cursor attendu |
| 07/12/2026 | Morris demande consolidation des cadrages et du suivi global | v0.4 ; cadrage lot 2 initial et suivi global | Revue documentaire puis retests |

**Prochaine action :** revue du candidat et du handoff de finalisation A/B/C lorsqu'ils sont disponibles, puis retests DEV et réception Morris. Le cadrage initial du lot 2 n'est pas un mandat d'exécution. **Trajectoire Morris du 07/12/2026 :** finalisation A/B/C et livraison DEV du macro-lot 1 → qualification et réception Morris → macro-lot 2 « Disponibilité et autorité de réalisation » → chantier transverse dédié à la restitution conversationnelle Nora / Studio → poursuite de la qualification intégrée selon les gates Morris. Aucun GO N06, merge, promotion ou adoption induit. Le chantier conversationnel est **KNOWN GAP — DEFERRED BY MORRIS / NO BUILD GO** ; le report n'est ni une correction ni une acceptation.
