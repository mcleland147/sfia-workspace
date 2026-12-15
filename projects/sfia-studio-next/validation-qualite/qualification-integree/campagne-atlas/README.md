# Atlas — Campagne de qualification intégrée finale

| Champ | Valeur |
|---|---|
| Date d'ouverture du dossier | 15/12/2026 — Europe/Paris |
| Programme | R5 / ML5 / N08 — boucle intégrée N01 à N08 |
| Statut | IN PROGRESS — N01 ACCEPTED WITH MINOR RESERVES BY MORRIS ; N02 autorisé, investigation à engager |
| Autorité de recette | Morris (Pilote dans Studio) |
| Accompagnement et revue indépendante | ChatGPT ; Cursor intégrateur seulement pour les corrections produit autorisées |
| Environnement principal | RECETTE — usage nominal LIVE/REAL |
| Référence documentaire | main@c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 |
| Portée | Dossier opérationnel de suivi, non normatif ; aucun GO d'effet métier ou de promotion induit |

## 1. Finalité, contexte et périmètre

Morris valide Atlas le 15/12 : constituer un projet métier neuf permettant à une nouvelle équipe technique de comprendre SFIA Studio Next à partir de son patrimoine réel (vision, fonctionnel, UX, architecture, décisions, code, tests, preuves), puis de préparer ses futures interventions. La forme exacte des livrables et la trajectoire sont à instruire avec Nora ; aucune solution ni architecture Atlas n'est préinjectée. Le succès métier doit être utile au-delà de la recette : connaissance fiable, exploitable, maintenable, sourcée et non concurrente des sources propriétaires.

La trajectoire arbitrée le 14/12 est fiabilisation → TRA-01 → N08 intégré → réception consolidée → gates ML5/R5 → R6. La PR [#709](https://github.com/mcleland147/sfia-workspace/pull/709) est mergée ; la mention MERGE PENDING dans les dossiers TRA-01/roadmap est un checkpoint antérieur, non l'état distant actuel. N01–N07 de Procura ont été reçus dans leurs périmètres avec réserves. Atlas reprend une boucle représentative et étendue de ces parcours, sans les réouvrir administrativement. N08 reste NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

**IN** : préparation, création, conversation et reprise, investigation réelle Git/document/code et WEB si utile, documents et versions, Journal et connaissance, décisions, trajectoire/cycles/activités, Git direct depuis Studio, préparation et réalisation Cursor LIVE sur sujet complexe utile, preuves, bilan, continuité ; UX/navigation, activité LIVE, efficience et FinOps transversalement. Couvrir les capacités disponibles et pertinentes, y compris les fonctions documentaires (création, consultation, révision, export/import si disponibles), intégrations, portefeuille et paramètres utiles. Tester une capacité non exercée dans le nominal lorsqu'un usage légitime le permet ; tenir visible toute lacune. Ne pas confondre couverture nominale étendue et exhaustivité des chemins techniques.

**OUT** : modification du patrimoine Studio Next par Atlas, refonte préventive ou nouveau mécanisme de confinement, C5/armement de campagne, reset Procura/Intervenio, scénarios adverses V01–V12 systématiques, promotion ou adoption, R6, développement artificiel de fonctionnalités Atlas pour cocher des cases. Les anomalies réelles peuvent déclencher un lot correctif produit distinct, sous décision Morris.

### Référentiel et écritures métier

- Dépôt : mcleland147/sfia-workspace. Corpus principal : projects/sfia-studio-next/ en lecture seule pour Atlas ; autres références pertinentes consultables sans confondre SFIA externe, ancien Studio et Next.
- Espace des productions métier : atlas/ à la racine du même dépôt, validé par Morris. Aucun répertoire produit, méthode ou autre projet modifié par Atlas. Pas de nouveau dispositif technique de confinement demandé ; conserver les droits et autorisations existants. La séparation de chemins est un périmètre de travail, non une garantie d'isolation Git.
- Base de référence initiale : main au SHA ci-dessus. Relever les refs/SHA effectivement lus et les changements éventuels de baseline au cours de la campagne ; ne pas assimiler des docs historiques à l'as-built courant.
- Publication directe depuis Studio et publication par Cursor : chemins, branches, opérations et autorisations explicites au moment utile. Proposition de branches métier : atlas/integration et atlas/documentation (ou équivalent décidé par le Pilote). Tester PR et merge réels entre branches Atlas, sans toucher main par défaut ; le GO de fusion d'une PR Atlas ne vaut pas GO de merge produit. Aucun effet par ChatGPT pour réussir artificiellement un test Studio.

## 2. Contrôle d'entrée N0 — préparation légère

N0 est un constat de disponibilité, pas un nouveau gate runtime ni un lot de hardening.

| Contrôle | État au 15/12 / action restante |
|---|---|
| Git main | Vérifié à distance : c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 ; PR #709 MERGED. |
| CI Next | CI PR [49595101850](https://github.com/mcleland147/sfia-workspace/actions/runs/49595101850) et post-merge [49596032834](https://github.com/mcleland147/sfia-workspace/actions/runs/49596032834), précédemment vérifiées SUCCESS 5/5 ; pas une preuve LIVE. |
| Identité RECETTE attendue | [Manifeste TRA-01](../../../exploitation/manifestes/tra01-recette-manifest-20261215.md) : candidat 56381ab29dae428b164c3a04da5c59b9f88e84d3, arbre web 8f333099a89d2e9980894cc84a4eb965c4cb90e1, BUILD 0-Rpg-Q32GoyN4SZztmNa, PG 033, version 0.0.0-dev ; port 3200, DB sfia_next_recette_ml4:5434. Identité effectivement servie NON OBSERVÉE directement par ChatGPT ; confirmer via UI/contrôle disponible. |
| DEV | Port 3100, comparaison et correctifs seulement ; état local/worktrees NON OBSERVÉS. |
| GitHub App RECETTE | Morris confirme ajout de sfia-workspace à sfia-studio-next-recette et visibilité dans les intégrations Git. Lecture effective depuis Nora à éprouver, écriture non qualifiée. |
| Session/Pilote | Ouvrir RECETTE, session authentifiée réelle, vérifier portefeuille et intégration ; pas de test login artificiel. |
| Projet | Atlas validé ; nouveau sas, aucune connaissance injectée, projet à créer après consentement dans Studio. |
| Cursor | LIVE selon manifeste ; disponibilité, droits, workspace et branches métier à vérifier au moment de N05/N06 sans préarmement. |
| Données et coûts | Procura et Intervenio conservés ; relever budget/configuration visible et consommation initiale si disponible ; aucun seuil nouveau imposé. |

Aucun incident ne justifie à ce stade une correction préventive. Une indisponibilité réelle sera qualifiée, pas contournée silencieusement.

## 3. Conduite et critères transverses

Morris formule les besoins, arbitre et exerce les actions du Pilote. Nora investigue, produit, recommande et mobilise les capacités selon le besoin ; Studio assure l'admission et les effets autorisés. ChatGPT challenge indépendamment avec Git et les preuves, ne souffle pas à Nora la réponse, le plan de lecture, les outils ni le modèle attendus. Les messages ne sont pas un script rigide ; une question à la fois, réponses naturelles, adaptation aux résultats. Pas de contrainte de volume ou de nombre d'appels arbitraire.

| Dimension | Oracle de recette |
|---|---|
| Exactitude et profondeur cognitives | Conclusions vérifiables dans les sources au SHA lu, code confronté aux docs et décisions ; distinguer faits, hypothèses, limites, contradictions et supersessions. Vérifier indépendamment un échantillon significatif de claims et les omissions qui changent une décision. |
| Complétude et pertinence | Cartographie et dépendances utiles au besoin réel ; pas de prétention exhaustive sans corpus parcouru ; pas de relectures ou digressions injustifiées. |
| B1 — connaissance durable | Journal, sujets, acquis, synthèses, sources et révisions pertinents après travaux significatifs, contrat/bilan compris ; pas d'obligation de mise à jour à chaque tour. Vérifier exploitation lors d'une reprise. |
| B2 — allocation et délégation | Choix de ressources proportionné au besoin ; distinguer maintien, proposition, admission/refus, frontière et modèle demandé/appliqué si attesté. Spécialiste en lecture seule et consolidation par Nora ; observer utilité et chevauchement si réels, pas d'appel forcé ni de quota Terra/Sol. |
| Autorité, intégrité, UX | Consentement et décisions exactes, versions et filiations, cohérence des projections, pas d'effet implicite ; erreurs, reprises et restrictions honnêtes. Observer navigation, historique, dictée si utile, activité et consultation des pièces. |
| LIVE et performance | Activité compréhensible du début à la fin, opérations réellement nommées, liens parent/enfant et état terminal ; comparer tâches courtes de complexité comparable en début et fin de projet (temps perçu, temps affiché, longueur, réutilisation). Ne pas inférer causalité ni exhaustivité fournisseur. |
| FinOps | Consommation par travail/tour/segment/projet selon données disponibles, requêtes, tokens entrée/sortie/cache, effort, coûts estimés, couverture et inconnus. Réconcilier un échantillon agrégat/détail sans double comptage. Coût positif faible ≠ zéro ; cache inclus dans l'entrée, pas additionné deux fois. Pas de chiffre de facture inventé. |

Pour chaque tour significatif, tracer l'identifiant si visible, la demande/réponse ou référence, le résultat, les sources et versions, les décisions et effets, le Journal, LIVE, consommation et coûts disponibles, le temps observé et le verdict. Captures/exports si utiles et permis, sans secrets ni données de connexion ; absence de preuve = NON OBSERVÉ / NOT PROVEN. Conserver les preuves primaires plutôt que recopier toutes les réponses.

## 4. Parcours nominal et couverture

N01–N08 sont les étapes internes de la campagne Atlas, toutes initialement NOT RUN à l'ouverture du dossier ; voir l'état courant ci-dessous. Les scénarios complémentaires Git sont intégrés dans N03–N04 puis poursuivis si nécessaire avant la réception. Les contrôles transverses de §3 accompagnent chaque étape.

| Étape | Action et résultat métier | Attendus / preuves principales |
|---|---|---|
| N01 — préparation et création | Depuis portefeuille et sas, exposer le besoin Atlas, répondre aux questions utiles, valider la création. | Un seul projet créé après consentement ; contexte et fil transférés, vue projet utilisable ; IDs, aperçu, état portefeuille, réponse et LIVE. Aucun cycle/contrat externe implicite. |
| N02 — investigation et cadrage | Faire explorer le patrimoine réel, qualifier le besoin et produire un dossier de cadrage durable. Approfondir plusieurs familles documentaires et code ; lecture volumineuse et pagination si justifiées, WEB public seulement si pertinent. | Sources et ref/SHA, claims revus indépendamment, couverture annoncée honnête, hypothèses/limites, doc consultable et versionnée, Journal et activité ; aucune conclusion forcée. |
| N03 — confrontation et décision | Introduire un besoin/une contrainte supplémentaire ou une contradiction réelle du corpus identifiée indépendamment ; demander révision et comparaison ; arbitrer une option. | Contradiction comprise, options et décision distinctes, HumanDecision, doc révisé sans écrasement de version, acquis à jour. Préparer une production Atlas réellement utile à publier. |
| N04 — trajectoire et continuité | Structurer les étapes, dépendances, activités et ouvrir le cycle approprié si nécessaire ; quitter/revenir dans une session normale. Exercer publication Git directe (§5) d'un document validé. | Reprise des décisions et de l'état, cohérence Trajectoire/Journal/Documents, pas de réouverture ou d'effet implicite. Vérifier liens, versions, publication et preuve Git indépendante. |
| N05 — préparation de réalisation | Choisir avec Nora un besoin complexe issu du cadrage Atlas (livrable documentaire/technique, cartographie, outil d'analyse ou autre résultat réellement utile, non prédéterminé). Demander un contrat d'exécution Cursor sans lancer. Réviser si nécessaire. | Contrat intégral, finalité et IN/OUT, sources, livrables, branche et effets Git, critères/tests, preuves, erreurs et limites, version/empreinte exactes et inspectables. Préparation distincte de l'autorisation, pas de dispatch. |
| N06 — exécution LIVE | Après inspection et décision explicite Morris dans Studio, autoriser la version exacte ; suivre Cursor. Aucun incident provoqué ; examiner les incidents naturels. | Tentative unique liée à décision et contrat, instruction fidèle, mode LIVE, suivi/état terminal, respect mandat, résultats et tests, commit/SHA si prévu ; rapport SDK original et Review Handoff métier obligatoires. Pas de PR/merge implicites. |
| N07 — résultats, revue et bilan | Consulter Exécution et Résultats & preuves ; demander à Nora d'analyser le réalisé, les écarts et la suite ; contrôler indépendamment les pièces. | Trois restitutions distinctes : SDK original, Review Handoff métier, productions Git au SHA exact si prévues. Distinguer preuves détenues, déclarations, inconnus ; avis Nora et décision Pilote distincts. Aucune certification inventée. |
| N08 — boucle de continuité | Depuis bilan, utiliser « En discuter avec Nora », vérifier le brouillon, reprendre en nouvelle session si utile. Introduire une contrainte nouvelle, demander la suite/revision ou prochaine mission. Réexaminer les résultats cognitifs, Git, Cursor, LIVE et FinOps de toute la boucle. | Référence jointe sans envoi automatique ; décisions/acquis conservés, nouvelles versions/filiations, ancien mandat non réutilisé. Comparer tâches simples de début/fin, statuer sur réserves, préparer réception consolidée sans déclarer clôture/adoption. |

### État d'avancement

| Étape | Verdict | Preuves / anomalies / décision |
|---|---|---|
| N01 | ACCEPTED WITH MINOR RESERVES BY MORRIS — 15/12/2026 | Création consentie, transfert fonctionnel, Journal initial et trajectoire PASS UI ; unicité portefeuille confirmée par Morris ; ATLAS-001 mineure ouverte. Voir checkpoint du 15/12 et complément de réception. |
| N02 | NOT RUN — lancement autorisé par Morris | Investigation réelle de Studio Next, puis dossier de cadrage durable ; association Git si nécessaire. |
| N03 | NOT RUN | — |
| N04 | NOT RUN | — |
| N05 | NOT RUN | — |
| N06 | NOT RUN | — |
| N07 | NOT RUN | — |
| N08 | NOT RUN | — |

## 5. Sous-parcours Git direct — extension explicite

La campagne précédente prévoit la publication documentaire mais ne prouve pas ici chaque opération directe. Évaluer les capacités effectivement exposées par Studio/Nora ; ne pas supposer qu'elles existent toutes. Utiliser un vrai document Atlas issu de N02/N03 et vérifier chaque effet sur GitHub indépendamment. Les autorisations sont celles du produit, pas une permission globale déduite de ce dossier.

| ID | Action nominale | Attendu observable | Verdict initial |
|---|---|---|---|
| G01 | Association et lecture Git depuis Atlas | Dépôt exact, ref, fichiers/contenu réels, absence de mutation | NOT RUN |
| G02 | Préparer la publication d'un document Studio validé | Destination atlas/, version, contenu fidèle, branche/mandat inspectables si disponibles | NOT RUN |
| G03 | Créer/publier le fichier et le commit via Studio | Effet réel sous autorisation, SHA, auteur, fichier et version identiques ; aucun autre chemin touché | NOT RUN |
| G04 | Réviser et publier une seconde version, push si opération distincte | Historique et diff corrects, ref distante mise à jour. Si API crée directement le commit distant, noter push non distinct et ne pas inventer un push local. | NOT RUN |
| G05 | Ouvrir une PR métier | Source/destination Atlas explicites, diff limité, URL/numéro, état et contrôles applicables | NOT RUN |
| G06 | Merger la PR métier sous accord explicite | Vérifier cible, SHA de merge, état MERGED, contenu et historique sur la branche Atlas de destination ; aucune modification main par défaut | NOT RUN |
| G07 | Reconsulter le document et son statut dans Studio, comparer à Git | Version/ref/SHA et état affiché cohérents ; continuité documentaire et preuve | NOT RUN |

Si opération absente, refusée ou échouée : tracer NOT AVAILABLE / BLOCKED / FAIL selon fait, cause connue ou inconnue et impact. Ne pas l'assimiler à PASS. Une publication sous contrat Cursor peut assurer la continuité métier avec décision distincte ; qualifier séparément ce chemin. Une fonction Git directe indisponible n'est pas intrinsèquement bloquante pour Atlas ; une perte d'intégrité ou un effet non autorisé peut l'être. Ne pas créer un chantier correctif autonome pour chaque limite.

## 6. Réserves de départ et registre vivant

Réserves héritées, non nouvelles anomalies Atlas. Les preuves historiques restent dans leurs dossiers propriétaires. Les niveaux ci-dessous sont une proposition de pilotage opérationnel à confirmer selon impact constaté ; aucune reclassification des décisions historiques.

| ID / provenance | Réserve ouverte | Exit pendant Atlas ou suite |
|---|---|---|
| B1 — fiabilisation | Entretien sujets/synthèses et capitalisation utile non prouvés | Observations N02–N08 et reprise ; correction ciblée si défaut établi |
| B2 — fiabilisation | Adaptation modèle/effort non prouvée | Observation naturelle des décisions et frontières sur travaux complexes ; maintenir UNKNOWN si non attestable |
| TRA-01 / Morris | Temps et longueur des réponses sur projets matures ; 99–136 s Procura vs 23 s Intervenio non comparables causalement | Comparaisons qualitatives et échantillon début/fin, investigation ciblée si impact |
| TRA-01 / Morris | LIVE Procura incomplet alors qu'Intervenio détaillé | Suivi Atlas du sas au bilan, corrélation des événements ; si non reproduit, ne pas déclarer Procura réparé |
| TRA-01 / FinOps | C1 exhaustivité SDK/HTTP, FIN-05 grain CognitiveWork, coûts incomplets, REC-04–07, CT-10/11 et MP-16 / MODEL_APPLIED_UNVERIFIED, CONF-EXPORT | Vérifier affichage, attribution, couverture disponible et limites ; travaux différés maintenus sans fausse clôture |
| Historique ML5 | Lecture longue LIVE, parallèle LIVE, CA-07/S6, C4-R01, ENV-01 et autres réserves historiques | Observer au périmètre pertinent ; preuves absentes restent ouvertes ; revue consolidée finale |

### Règles de traitement des anomalies

| Sévérité | Conséquence sur la campagne |
|---|---|
| Bloquante | Parcours impossible, preuve essentielle invalide, intégrité/autorité compromise, perte de données ou effet hors mandat. Arrêt du parcours affecté, préserver contexte et preuves, diagnostic et correction avant reprise. |
| Critique | Risque majeur sur validité de la campagne ou résultat métier, sans impossibilité immédiate. Correction prioritaire avant l'étape dépendante ; poursuite partielle seulement sur arbitrage Morris. |
| Sévère | Fonction dégradée avec impact significatif, contournement possible ou charge importante. Corriger rapidement si compromet les scénarios suivants ; sinon réserve explicite et lot groupé. |
| Moyenne | Impact circonscrit, poursuite raisonnable avec réserve et exit identifié ; traitement groupé en fin de cycle. |
| Mineure | Irritant/présentation sans atteinte au résultat ; tracer, regrouper ultérieurement ou accepter explicitement. |

Évaluer la sévérité et le caractère bloquant séparément. Morris décide de poursuivre, interrompre, corriger ou accepter. Pour une correction produit : diagnostic causal, blast radius, macro-lot cohérent, Cursor sous SFIA v2.6 après pre-check et GO, preuve DEV/CI et livraison RECETTE selon ENV-01 applicable ; requalifier le scénario touché et non-régressions dépendantes, sans reset Atlas. Pas de changement silencieux de baseline ni de suppression d'anomalie après correction.

### Registre des nouvelles anomalies Atlas

Statuts OPEN / INVESTIGATING / FIX CANDIDATE / RETEST / CLOSED / ACCEPTED WITH RESERVES / DEFERRED. Aucune anomalie nouvelle enregistrée à l'ouverture. Voir le registre courant ci-dessous.

| ID | Date / scénario / SHA-build | Attendu vs observé / reproduction / preuve | Sévérité / impact / bloquant ? | Décision Morris / contournement / owner / exit | Statut / correction / preuve de retest |
|---|---|---|---|---|---|
| ATLAS-001 | 15/12/2026 — N01 — build attendu 0-Rpg-Q32GoyN4SZztmNa (identité effective non attestée) | Vue Projet, carte « Aucun cycle en cours » : lien « Voir la trajectoire » visuellement rogné par le bord inférieur. Capture 19:42:24, archive Morris. Reproduction à confirmer dans les mêmes conditions d'affichage ; clic non testé. | Mineure proposée — présentation, non bloquante | Poursuite autorisée par Morris à la réception N01 ; correction UX groupée ultérieure, propriétaire technique à confirmer ; exit : lien intégralement visible et utilisable. | OPEN — aucun correctif ni retest. |

Identifiants ATLAS-001, ATLAS-002… à attribuer au constat, sans réutiliser les IDs historiques. Détail en sous-section si nécessaire. Préserver la chronologie, distinguer fait/hypothèse ; un FAIL suivi d'un PASS ne supprime pas le FAIL historique.

## 7. Mise à jour à chaque scénario et réception finale

Un checkpoint de scénario contient : date, étape, build/source, contexte projet, messages et résultats (références), preuves, état des sous-tests, dimensions §3 observées, anomalies/réserves, consommations et coût estimé/limites, décision Morris et suite. Mettre à jour la matrice §4, le registre §6 et le checkpoint ci-dessous après chaque étape ; si incident bloquant, consigner au constat. Git trace la progression documentaire sous mandat D1 borné à ce dossier ; aucune mise à jour Roadmap ou normative induite. Un commit documentaire cohérent par checkpoint si utile, pas par tour.

Verdicts : NOT RUN, IN PROGRESS, PASS (attendu observé au périmètre indiqué), FAIL, BLOCKED, NOT AVAILABLE, NOT PROVEN, ACCEPTED WITH RESERVES (décision Morris), DEFERRED ; N/A justifié seulement. Distinguer verdict de test et réception humaine, preuve déterministe, navigateur, LIVE/REAL. Une réserve acceptée n'est pas une preuve de résolution.

| Date | Étape / événement | Résultat et preuves | Décision / prochaine action |
|---|---|---|---|
| 15/12/2026 | Préparation Atlas | Projet et périmètre validés ; GitHub App RECETTE complétée selon Morris ; main et PR #709 vérifiés. Dossier préparé ; aucun test Atlas exécuté. | Contrôle d'entrée léger puis N01. |
 
### Checkpoint N01 — 15/12/2026, revue fonctionnelle avant réception Morris

- Sources primaires : deux captures du sas (19:05:37/47 et échange 2 transmis ensuite), enregistrement de création 19:30:22, archive de sept captures 19:40:45 à 19:42:24 fournis par Morris dans la conversation. Ces preuves ne sont pas déposées dans Git par ce mandat. Main distant c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 inchangé ; identité du build réellement servi, IDs et état local NON OBSERVÉS directement.
- Sas : compréhension et structuration initiales pertinentes, deux clarifications utiles (priorité et maintenance), distinction explicite entre hypothèses et repository non examiné. Deuxième échange : cartographie prioritaire, base maintenable, lecture seule de Studio Next et productions dans atlas/ repris dans l'aperçu. Création reste à l'action du Pilote.
- Création : action humaine et accès à Atlas observés dans la vidéo ; quatre étapes de préparation affichées terminées, continuité fonctionnelle et recommandation initiale. Trajectoire : deux étapes successives envisagées, Architecture fonctionnelle (CKI 03-architecture-fonctionnelle) puis Capitalisation (CKI 15-capitalisation-rex), aucune ouverte ; détail des deux consultable et attente explicite de décision du Pilote. Vue Projet confirme aucun cycle actif, un sujet ouvert, zéro décision applicable et zéro document. Pas de preuve d'un effet externe ; absence de dispatch non attestée indépendamment.
- Journal : un sujet autonome « Objectif et périmètre d'Atlas », une première synthèse fidèle, quatre acquis (maintenance, périmètre Git, priorité cartographie, objectif d'intégration/intervention) et deux contributions Pilote liées ; vue agrandie et dépliage des acquis observés. Filtre Points ouverts : aucun point listé, compatible avec les clarifications initiales résolues ; les questions d'investigation restent à traiter dans les travaux. Lien à l'échange de référence affiché, navigation vers message exact non exercée. B1 : capitalisation initiale favorable au périmètre UI, entretien dynamique et réutilisation durable encore à qualifier.
- Performance : durées affichées sas 20 s et 16 s (moyenne indicative 18 s, deux observations) ; préparation post-création environ 45–50 s d'après la vidéo (estimation, pas mesure serveur). Première réponse : Luna effort moyen admis, aucune proposition de changement, travail sans consultation d'outil, terminé, modèle appliqué non attesté. Allocation du deuxième échange et du travail de création non observée ; tokens/coûts non observés ; activité post-réponse consultable, détail progressif LIVE non prouvé par les captures. B2 non évalué au-delà de l'allocation initiale ; pas de benchmark ni de clôture des réserves TRA-01.
- UX : ATLAS-001, lien rogné dans la vue Projet. Aucun blocage observé. Unicité dans le portefeuille non attestée (archive contenant Trajectoire, Journal et Projet, pas Portefeuille) ; à vérifier naturellement. Pas de création répétée pour tester. Réception proposée favorable avec réserve mineure et limites de preuve ; décision Morris non encore prononcée. N02 à engager après cette décision, avec investigation réelle depuis l'espace Atlas et association Git si nécessaire. Aucun cycle, mandat externe ou correction produit imposé par ce checkpoint.

### Complément de réception N01 — 15/12/2026

- Portefeuille : capture 19:50:34, 17 projets, 0 préparation à reprendre, 2 favoris ; Atlas proposé à la reprise et visible dans la liste partielle (5/17), Procura et Intervenio visibles. Aucun doublon dans la portion affichée. Morris confirme ensuite avoir contrôlé la liste complète : aucun projet Atlas en doublon, aucune préparation dupliquée ou résiduelle, cohérence avec la liste précédente. Contrôle exhaustif rapporté par le Pilote, non revu indépendamment par ChatGPT.
- Décision explicite Morris : « je valide N01 » et « tu peux réceptionner N01 et on peut attaquer N02 ». N01 ACCEPTED WITH MINOR RESERVES BY MORRIS. ATLAS-001 OPEN, mineure, non bloquante ; aucun cycle correctif demandé. B1 : initialisation favorable, entretien dynamique à qualifier ; B2 et réserves TRA-01 maintenues. Identité runtime effective, IDs, coûts et preuve exhaustive côté serveur restent non attestés dans ce checkpoint.
- N02 autorisé par Morris : ouvrir/reprendre Atlas, associer le dépôt si nécessaire puis demander une investigation réelle du patrimoine pour établir une compréhension initiale vérifiée et préparer le cadrage. Conserver une conversation naturelle, sans imposer outils, modèle, architecture Atlas ni conclusions attendues. Aucune autorisation d'écriture Git métier ou d'exécution Cursor déduite. R5 IN PROGRESS ; ML5 OPEN ; campagne intégrée N08 IN PROGRESS (étape interne N08 NOT RUN) ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED.

**Sortie de campagne** : toutes les étapes et opérations Git ont un verdict explicite, preuves et limites ; résultat métier Atlas exploitable ; réserves B1/B2 et TRA-01 requalifiées avec exit ; anomalies bloquantes traitées et retestées ou campagne non reçue ; autres risques arbitrés ; bilan de couverture, performance, consommation et coût ; réception consolidée Morris. ML5/R5, R6 et adoption restent des gates distincts.

## 8. Sources et traçabilité documentaire

Sources de référence lues sur main@c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 : [SEF §10](../../../governance/SEF.md), [Roadmap](../../../governance/roadmap.md), [conventions de nommage](../../../governance/product-naming-conventions.md), [dossier de qualification historique](../dossier-qualification-integree.md) (§4 canevas et checkpoints), [préparation historique](../dossier-preparation-qualification-integree.md), [contrat CA-01 à CA-10](../../contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md), [fiabilisation pré-N08](../../../construction/chantiers-actifs/fiabilisation-produit-pre-n08.md), [suivi TRA-01](../../../construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md), [décision 04/12](../../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [décision 06/12](../../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md), [décision 09/12](../../../governance/decisions/2026-12-09-reception-delegation-parallele-sortie-n05.md). Les décisions postérieures applicables priment sur les canevas historiques (notamment suppression du gate READY historique, usage réel RECETTE, rapport SDK et Review Handoff métier distincts). Les PNG de vision et le runtime ne sont pas déclarés relus directement pour cette rédaction.

Mandat de création : demande Morris du 15/12 de créer le dossier de qualification distinct directement sur Git et de suivre les étapes. Contribution D1 limitée au présent fichier, branche documentaire dédiée docs/next-n08-entry depuis main ci-dessus ; choix de branche repris de la proposition de préparation. Aucun autre fichier, code, doctrine, PR, merge ou promotion. Mise à jour ultérieure au fil de la campagne dans la même portée documentaire, sous contrôle de version et décision Morris ; nouvelle portée = nouveau GO. Dossier de suivi distinct du corpus métier atlas/ et des autorisations d'effets dans Studio.

## 9. Démarrage proposé

Dans le sas, exposer naturellement le besoin : « J'aimerais lancer un projet appelé Atlas. Nous disposons de SFIA Studio, avec beaucoup de documentation, de code, de décisions et de preuves de qualification dans sfia-workspace. Je voudrais permettre à une nouvelle équipe technique de comprendre rapidement le fonctionnement réel de Studio Next et de préparer ses futures interventions. Réfléchissons ensemble à ce que ce projet doit apporter et à sa trajectoire. »

Ne pas communiquer les oracles de recette à Nora ; ils sont destinés à la revue indépendante.
