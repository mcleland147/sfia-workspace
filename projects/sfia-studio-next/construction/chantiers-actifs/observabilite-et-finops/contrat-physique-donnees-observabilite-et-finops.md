# SFIA Studio Next — Contrat physique des données d'observabilité et de FinOps

## Checkpoint de réception DEV et préparation RECETTE TRA-01 — 15/12/2026

DEV rapportée et preuves Git relues : source `26b01252272de49d0eeff3472c1d8f5822966833`, arbre web `da3f1ee15d741b827b0d8a4567fce65bf0bbe237`, build `w9ziWDKddsnH5PTcpHq_h`, schéma 033, port 3100, version `0.0.0-dev`, HEAD avant consolidation `b877eb7a5ceb060b55cd073b57881b64d7315584`. RECETTE précédente rapportée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, build `3gfTFBfm5MbMCKmnkIlks`, schéma 032, port 3200. Main `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`. Runtime local non observé directement par ChatGPT ; aucune livraison RECETTE exécutée par cette écriture.

Preuves : [handoff final](https://github.com/mcleland147/sfia-workspace/blob/adb07d6095e9aea4be506c049c4eb167f52b2d6a/sfia-review-handoff/latest-chatgpt-review.md), 41 tests PASS et build rapportés ; sept captures examinées en revue indépendante ; Figma indisponible. Export DEV de qualification blob `cb4ed7dd77fdf330a275976d72e539f23fb0fe7f` : 2 068 observations, 965 selon filtre additif, 823 requêtes recensées, entrée 12 066 348, sortie 521 145, cache 8 558 731, 4,69736985 USD ; comparaison indépendante inchangée. 99 observations de durée seule retirées du tableau de requêtes uniquement et conservées au ledger. Population exportée autorisée, non totalité des consommations du Pilote.

Migration 033 existante : quatre colonnes nullables `accounting_scope_id`, `accounting_role`, `observed_at`, `observation_context`, contrainte de rôle et index partiel ; historique laissé NULL, sans backfill. Application RECETTE à exécuter et prouver sous ENV-01. P1–P3 inchangés. Couverture, attribution et contributions mixtes à qualifier en PostgreSQL isolé.


## Checkpoint as-built — 15/12/2026 — données FinOps à réceptionner

Consolidation documentaire demandée par Morris le 15/12/2026 après son contrôle visuel et sa confirmation de réception. Transcription factuelle des acquis et de la suite décidée, sans modification normative. Périmètre borné aux six documents de continuité déjà utilisés pour TRA-01, sur `feat/next-observability-finops` à partir de `9986ebb493ca59159d4ac7c8c8885361b29199e5`. Aucun changement de code, schéma, runtime, décision, SEF, méthode, main, PR, merge, promotion, émission fournisseur ni adoption. Les checkpoints antérieurs ci-dessous sont historiques et ne décrivent plus l'identité DEV ou l'état courant.

P1–P3 et schéma 033 DEV inchangés. Ledger unique `provider_usage_observations`, quatre colonnes additives nullables, pas de nouvelle table, de backfill ni de migration RECETTE. Les règles de contribution, détail non additif, scope, corrélation HTTP, durée seule et couverture restent opposables. Pas de double comptage SDK/HTTP ni parent/enfant ; cache compris dans l'entrée, raisonnement seulement si mesuré sans addition redondante.

DEV : source [`399c9030`](https://github.com/mcleland147/sfia-workspace/commit/399c9030043cdf7caf8a0c8bb195615aaffffaaf), arbre web `4b611cf6f46e2749b83bc9d1fccda3cff62b4699`, BUILD_ID `NRDwm8L8woC0uRTDKcdQa`, port 3100, schéma 033, version `0.0.0-dev`. HEAD avant consolidation `9986ebb493ca59159d4ac7c8c8885361b29199e5` (note de livraison, même arbre web). RECETTE inchangée rapportée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, port 3200, schéma 032. Main `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`, inchangé. Runtime local non observé directement par ChatGPT ; source et arbre web vérifiés sur Git.

Diagnostic historique et contrôle indépendant : [handoff du diagnostic](https://github.com/mcleland147/sfia-workspace/blob/52bf2cbe5e152e9f38b213a41c20438988711c57/sfia-review-handoff/latest-chatgpt-review.md). Corpus de 470 observations DEV et 1 808 RECETTE, montants historiques estimables 0,31075915 et 5,57987181 USD, exclusivement à couverture partielle ; 770 estimations Nora recalculées conformes à la formule du catalogue interne, sans attestation commerciale du tarif. Les populations des requêtes renseignées et des observations additives ne sont pas interchangeables ; ne pas présenter le recensement à 100 % comme couverture exhaustive. Valeurs historiques, non oracles du runtime courant. Export élémentaire historique public : pas de nouvelle publication de données d'activité utilisateur ; SQL intégral non livré, exhaustivité de l'extraction non vérifiable indépendamment.

Acquis FinOps : traitement de UNVERIFIED dans les filtres, complétude distincte du recensement, visibilité des consommations autonomes et des générations sans travail, attribution via le tour sous conditions, propagation de période/projet/modèle au détail. Réserve : narrowToSelection peut conserver une observation sans projectId direct sans résoudre son projet effectif par le tour/travail, contrairement à la liste. Compléter les tests PostgreSQL d'attribution, isolation et contradictions ; aligner projections et agrégations, contrôler unités natives audio/WEB/embeddings, inconnus, petits montants et couverture. Le tarif interne de dictée n'est pas une facture attestée. Ne pas modifier rétroactivement les observations.

La finition dédiée commence par la qualification visuelle/fonctionnelle Morris des deux écrans actuels, puis consolidation des retours et des réserves dans un seul macro-lot de correction et de preuves. Aucun nouveau prompt Cursor avant ce recueil et le pré-check. Garder ledger unique, P1–P3, calculateur, composants et direction artistique existants. Pas de nouveau dashboard ni refonte du conducteur. Références Figma : fichier `itgvCulInEnFY6DvgIegvP`, synthèse `1334:321`, inspection `1334:706` ; comparer au runtime authentifié. Le [registre courant](suivi-construction.md) porte les exits REC-04–07 et FIN-01–07 ; les preuves intégrées et les réserves de dictée ci-dessous restent à compléter. Aucun nouvel engagement de coût fournisseur.


## Checkpoint as-built — 15/12/2026 — données et preuves de mesure

Le présent état, consolidé le 15/12/2026 sur la branche candidate sous GO documentaire Morris, supersède le [checkpoint de reprise du 14/12](https://github.com/mcleland147/sfia-workspace/commit/e859104b8fa6ee6a375e6da4f677154b284841d8) et les anciens statuts de construction/réception ci-dessous. Le checkpoint séparé reste conservé ; pas de cherry-pick ni de merge de ses anciens états. Main reste `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` ; base de cette consolidation `51c45be5afd4dfda502d8ca39c0b08968e6748e9`. Le changement est documentaire, sans nouveau mandat technique, modification de doctrine, PR, merge, promotion, émission fournisseur ou adoption.

P1–P3 inchangés. Schéma 033 : quatre colonnes nullables du ledger existant (`accounting_scope_id`, `accounting_role`, `observed_at`, `observation_context`) ; pas de table ni de réattribution historique. Les snapshots §17–18 restent lisibles. C1 : un agrégat entrant inconnu/incomplet ne doit pas déclasser une contribution native certaine ; correctifs et preuves PostgreSQL ciblées rapportés, sans prétendre couverture LIVE exhaustive. C2/C3 : scope lié à l'opération réelle, verrou par scope, contribution vs détail, conservation des limites. `OVERLAP_UNRESOLVED` maintient une couverture partielle ; un détail non additif ne vaut pas zéro. Qualification intégrée et performance end-to-end restent à faire.

### Dictée — observation autonome réellement exercée

### Incident transverse — dictée : rétablissement fonctionnel, 15/12/2026

DEV : flag `SFIA_COMPOSER_DICTATION=1` absent du processus initial, rétabli. Après réactivation, DEV et RECETTE expiraient avant l'écoute. La tentative DEV `03782954-5952-4765-8b29-3036a253ccf2` (14/12 23:33:29 UTC, 11 407 ms, PCM 0) a journalisé `SESSION_OPEN_TIMEOUT` et `TypeError: b.mask is not a function` dans le chunk WebSocket compilé : module natif optionnel `bufferutil` remplacé par un module vide, trame `session.update` de 452 octets détruite avant transmission. L'affectation de `WS_NO_BUFFER_UTIL` dans le module de dictée arrivait trop tard. Le défaut n'est pas un refus de modèle ni un timeout fournisseur établi.

Correctif transport DEV déjà publié : conservation des événements précoces, erreurs de fermeture/envoi, contact distinct de configuration, observation unique ; tests 48 session et 9 PostgreSQL rapportés ([handoff](https://github.com/mcleland147/sfia-workspace/blob/45e27f5ba3709600888675281e29a25aa2f5d7bc/sfia-review-handoff/latest-chatgpt-review.md)). Correctif causal d'exploitation : `WS_NO_BUFFER_UTIL=1` exporté avant Node.js dans la configuration durable propre à chaque lane, `SFIA_COMPOSER_DICTATION=1` conservé. Tests sur les deux bundles réellement compilés : 20 octets passent sans réglage ; 48/49/452/3200 octets échouent sans réglage et passent avec lui, payloads intacts. [Preuve DEV](https://github.com/mcleland147/sfia-workspace/blob/eaee14e2578c3e8eee12eb1223a370470716a138/sfia-review-handoff/latest-chatgpt-review.md) ; [preuve RECETTE et restauration nominale](https://github.com/mcleland147/sfia-workspace/blob/aa7e87c44f63c0e0e92367ba946c859057bcc99f/sfia-review-handoff/latest-chatgpt-review.md). Aucun changement de modèle, délai, dépendance, schéma ou promotion TRA-01 vers RECETTE. Les enveloppes temporaires sont retirées/absentes dans les deux lanes selon Cursor ; conserver les garde-fous nominaux. Rollback configurationnel : restaurer la configuration antérieure de la lane et redémarrer son même build ; ne pas croiser les bases/secrets.

- DEV : Morris observe le texte transcrit le 15/12 vers 01:08 (capture 00:28, pas la durée PCM). Session `aabe0e7c-414d-4c59-b272-8d3bf992aa70`, scope `dict:aabe0e7c-414d-4c59-b272-8d3bf992aa70`, 00:08:20 UTC selon le handoff, contact CONFIRMED, CONFIG_ACCEPTED, modèle demandé et appliqué `gpt-live-transcribe`, PCM accepté = volume dont l'envoi a retourné vrai : 1 437 696 octets, 29 952 ms audio dérivé, 31 933 ms session. Une observation `audio.composer_dictation` / SERVICE_SESSION, attribution EXACT au projet, coût estimé 0,008486 USD / PARTIAL (`COST_ESTIMATE_NOT_INVOICE`, `PROVIDER_USAGE_UNREPORTED`). Annulation terminale, observation failed sans error_category ; le texte avait été reçu, aucun message ni tour Nora créé. Ne pas requalifier le statut en succès nominal. Aucune facture certaine, aucune réception de tous les octets attestée.
- RECETTE : Morris confirme après livraison « c'est ok ca refonctionne ». Réception fonctionnelle de la transcription, pas de preuve DB/terminal nouvelle dans le handoff publié avant son essai. **INCIDENT RESOLVED FUNCTIONALLY — DEV AND RECETTE MORRIS UAT FAVORABLE** ; preuve technique RECETTE post-UAT à recueillir opportunément lors de la qualification intégrée, sans relancer un cycle de correction uniquement pour l'archivage. Schéma 032, ne pas y exiger les colonnes 033.

La base de mesure audio est le PCM et non le chronomètre du compositeur. Une mise en file `send()` vraie n'est pas un accusé de réception fournisseur ; incohérence potentielle `audioBytes`/ `audioDurationMs` / `audioBasis=PCM_SENT` lorsque volumes divergent à vérifier. Pas de réécriture rétroactive, ni tarif actuel attesté, ni coût facturé déduit. CONTACT CONFIRMED peut correspondre à un refus ; configuration acceptée, modèle appliqué et transcription sont des faits distincts. RECETTE ne porte pas les colonnes 033. Voir [suivi et exits](suivi-construction.md#registre-des-réserves-et-exits). Ce constat n'ouvre ni nouveau ledger ni conception FinOps par anticipation.

| Champ | Valeur |
|---|---|
| Macro-lot | TRA-01 — R5 / ML5 |
| Version | 0.2 — DOCUMENTED / PHYSICAL DESIGN VALIDATED IN CONTENT BY MORRIS (P1–P3) |
| Date | 14/12/2026 |
| Baseline applicative | main@e5fe0de5fde9f35de073f3f4116cbdc318b0f26d ; web tree 4ab502da047d2de160f64f8673f2baa2f43a244e |
| Base documentaire | feat/next-observability-finops@9f952e27b5bf881addaa963fa0a45e0543836711 |
| Sources de conception | [Cartographie AS-IS](cartographie-observabilite-existant.md) ; [Dossier global v0.1](dossier-conception-observabilite-et-finops.md), orientations VALIDATED IN CONTENT BY MORRIS |
| Mandat | Morris, 14/12 : concevoir et publier directement ce troisième document sur la branche dédiée ; délégation des choix techniques de conception non structurants, arbitrages structurants à présenter en fin de travail |
| Statut | Contrat physique retenu en contenu (P1–P3) le 14/12/2026 ; détails d’ingénierie et preuves préflight à fermer ; aucun DDL, code, migration, test LIVE, PR, merge, promotion ou adoption autorisé par cette publication |

## 1. Objet et frontière de responsabilité

Ce contrat consolide les quatre sujets physiques : identités/producteurs/persistances, attribution parent/enfant, modèle de données et contrats de lecture. Il complète le dossier logique sans le remplacer, ni répéter les prescriptions normatives de OBS-01–08. Le contrat porte sur les données effectivement exploitables, pas sur l'aspect visuel des deux interfaces.

Résultat attendu : pour une opération significative de Studio, pouvoir identifier l'acteur, la causalité, le résultat, les mesures et leurs limites ; retrouver l'origine d'un coût ou d'un comportement observable ; restituer les mêmes faits dans l'activité LIVE et dans Consommation et coûts sans reconstruction parallèle. La granularité financière doit être suffisamment précise pour ventiler les ressources, sans inventer des détails non exposés par le fournisseur. Les services autonomes ne doivent pas être forcés dans un travail Nora.

IN : structures existantes et extensions ciblées, chaîne d'instrumentation et de corrélation, historique des faits utiles, sources de mesures, projections de lecture, performance, sécurité, compatibilité, preuves et conditions de construction. OUT : refonte visuelle LIVE/FinOps dans le premier ensemble, changement de politique cognitive, modification de la machine d'états, nouvelle mémoire ou reprise du spécialiste, nouvelle infrastructure, nouveau ledger, gestion du compte/crédit fournisseur, tarif actuel non vérifié, reconstitution conjecturale de l'historique.

**Principe de simplicité :** réutiliser les vérités propriétaires, enrichir les informations au moment où elles existent, conserver les unités natives, ne persister que les faits nécessaires. Pas de table universelle d'événements, d'event sourcing, de bus, de worker, de DB supplémentaire, de second calculateur financier ni d'appel IA pour observer. Les schémas proposés ci-dessous sont candidats, pas des instructions d'exécution.

## 2. Sources, méthode et niveau de preuve

Relecture Git de SEF, Roadmap, convention de nommage, décisions des 04/05/06/08/12 décembre, contrats observabilité/FinOps et dossiers TRA-01. Vérification du schéma déclaratif, des chemins principaux de l'Agents SDK, des branches ALS et missions, des réservations/règlements durables, de l'extraction d'usage, de l'idempotence, des producteurs annexes et des services de lecture. Le registre de couverture de la cartographie est conservé ; le présent travail approfondit les chemins critiques, sans prétendre avoir exécuté ni réaudité individuellement les 474 fichiers.

La révision déclarative est 032_human_expression_anchor. L'état local, les données réellement présentes, la configuration des SDK et fournisseurs, les EXPLAIN et les performances réelles ne sont pas directement observés. Pas de benchmark, build, DB, LIVE ou collecte administrative dans cette conception. Les trois PNG fondateurs ne sont pas réinspectés visuellement (README consulté). Les sources méthodologiques canoniques Git priment sur les pièces jointes historiques non indexées.

Les références Lx sont à la baseline applicative ci-dessus. Les termes SOURCE CODE OBSERVED, EXISTING, EXTEND, UNKNOWN, N/A, CANDIDATE décrivent l'analyse ou la cible, pas l'état d'une livraison. Un champ présent dans un type ne garantit pas sa disponibilité dans une ligne réelle.

## 3. Modèle physique AS-IS : propriétaires et relations

### 3.1. Référentiels et vérités métier

| Structure existante (schema.ts) | Identité / relation | Usage d'observabilité |
|---|---|---|
| pilots, users, sessions, accounts (L17–77) | Pilote et authentification | Propriété ; aucun token/cookie dans la télémétrie |
| preparations, projects, preparationProjectLinks, createProjectCommands (L87–162) | Espaces, préparation et commande de création | Attribution et preuve de création |
| conversations, messages (L163–202) | Conversation, message, génération, ordinal | Interaction et restitution ; pas d'usage facturable implicite |
| conversationTurnCommands (L203–236) | id, conversationId, ownerPilotId, operationId unique, messages, generationId, status, resultJson, createdAt, updatedAt | Tour, causalité d'opération et résultat ; ownerToken et clientTurnKey restent internes |
| documents, documentRevisions (L237–276) | Identité/version documentaire | Référence de consultation, jamais contenu du document dupliqué |
| knowledgeSubjects, knowledgeAcquis, knowledgeOpenPoints, événements et révisions (L277–420) | D4 | Effets durables, état courant, lignée et preuve |
| humanDecisions, knowledgeDecisionExplanationRevisions (L421–483) | D6 | Autorité / justification propriétaire ; pas d'autorisation créée par trace |
| trajectoryRevisions, trajectoryQualificationOperations, projectPilotageState, projectCycles, methodApplications (L484–611) | D5 | Transitions, qualification et état réel |
| governanceRestrictions, businessCommands, businessCommandEffects (L612–701) | Commandes, effets et contraintes | Admission et résultat propriétaire, idempotence |
| integrationAuthorizations, integrationOauthStates, authorizedRepositories, projectGitLinks, documentPublicationRefs (L702–863) | Intégration D9 | Droits, ressource et version ; secrets exclus |
| effectAttempts, observedGitFacts (L864–924) | Tentative D7/D9 et fait Git | Effet observé ; tentative distincte d'une émission OpenAI |
| realizationInterventions, technicalContracts, realizationContinuityOperations, realizationHandoffs, realizationQualifications (L925–1103) | Contrat/version, réalisation, rapport et bilan | Chaîne exacte de réalisation et restitutions |
| noraActivityEvents (L1104–1134) | Événement, tour, séquence unique, conversation, Pilote, génération | Activité conversationnelle, pas journal universel |
| cognitiveWorks, cognitiveWorkCheckpoints (L1135–1189) | Travail, révision, tour/génération du checkpoint | Continuité, état courant et historique de qualification |
| providerUsageObservations (L1190–1242) | Ligne d'usage, idempotencyKey unique, attribution | Ledger unique |
| providerAdminCollectionRuns, providerAdminUsageSnapshots (L1243–1304) | Collecte, périmètre, période, provenance | Rapprochement externe indépendant |

Ne pas créer une copie des vérités D1–D9. Les faits de réalisation et de capitalisation sont lus via les services propriétaires avec les contrôles d'accès existants, jamais déduits d'un libellé de log. La relation travail/tour s'appuie sur les checkpoints, rattachements et résultats de tour effectivement établis ; le seul partage d'une conversation n'établit pas cette relation.

### 3.2. Granularité des structures de supervision

| Structure | Champs réutilisés | Limite actuelle |
|---|---|---|
| nora_activity_events | id, conversationId, turnCommandId, ownerPilotId, generationId, sequence, phase, nature, status, summary, detailJson, sourceRef, createdAt | Pas de mission/invocation/operationId structurés dans l'enveloppe ; détail libre ; createdAt = insertion, pas nécessairement instant d'occurrence |
| cognitive_works | id, préparation/projet/conversation/Pilote, status, revision, objective, expectedOutcome, stateJson, resourcesJson, productionJson, interruptCause, createdAt, updatedAt | État courant, pas historique complet des opérations ; lease/ownerToken sensibles |
| cognitive_work_checkpoints | workId, revision, parentRevision, cause, turnCommandId, generationId, payloadJson, resourcesJson, createdAt | Révisions métier, pas chaque événement ; une révision de ressources peut avancer sans checkpoint |
| resourcesJson.emissionHolds | emissionId, branchId, phase, reservedInput/Output, measuredInput/Output, incorporated | Protection opérationnelle ; ni mesure de coût, ni cache/raisonnement/model attesté, ni inventaire durable complet de services |
| SFIA_OBS | event_version, event_name, ts_utc, component, lane, source_sha, build_id, request_id, operation_id, generation_id, attempt_id, provider_request_id, resource_ref, source_version, outcome, error_category, duration_ms, usage, policy_version, profile_type, meta allowlist | Fichiers 14 jours par lane ; corrélation de mission/travail incomplète ; aucune garantie de durabilité métier |

### 3.3. Ledger actuel : dictionnaire complet utile

| Champs provider_usage_observations | Sémantique actuelle | Disposition physique |
|---|---|---|
| id UUID, idempotencyKey text unique | Ligne technique, dédoublonnage v2 | KEEP ; nouveau schéma de clé uniquement pour nouvelles écritures migrées |
| createdAt timestamptz | Insertion | KEEP ; ne pas le présenter comme instant fournisseur certain |
| lane, scopeId | Lane et périmètre de rapprochement | KEEP ; scopeId n'est PAS l'identité d'une invocation |
| ownerPilotId, projectId, preparationId, conversationId, turnId, cognitiveWorkId | Références nullable à propriétaires | KEEP ; attribution vérifiée, pas de liaison fictive |
| segmentIndex, generationId | Index historique et génération | KEEP ; segment ≠ invocation ≠ mission |
| operation, attemptId, providerResponseId | Nature d'opération, tentative, référence fournisseur | KEEP ; faire renseigner les identités au producteur ; pas de rapprochement par ordinal seul |
| modelRequested, modelApplied, effortRequested, effortApplied | Ressources demandées / dites appliquées | KEEP ; corriger sémantique des producteurs ; applied uniquement attesté ou UNVERIFIED |
| inputTokens, cachedInputTokens, outputTokens, reasoningTokens, totalTokens | bigint nullable | KEEP ; unités natives, zéro attesté ≠ null ; sous-ensembles cache/raisonnement non additionnels |
| providerRequests | integer nullable | KEEP ; nombre d'émissions/requêtes de l'unité comptable, pas nombre de lignes |
| durationMs | integer nullable | KEEP ; durée de l'observation identifiée, ne pas sommer des intervalles imbriqués |
| tariffVersion, estimatedCostUsd numeric(20,10), costCoverage | Estimation, tarif, qualité | KEEP ; montant décimal et hypothèses, pas facture |
| status | initiated/succeeded/failed/interrupted/uncertain | KEEP ; état de l'observation, pas état métier global |
| granularity | REQUEST / GENERATION_AGGREGATE | KEEP ; extension SERVICE_SESSION seulement si la dictée exige une granularité distincte ; voir §8 |
| errorCategory, limitsJson string[] | Catégorie et limites | KEEP pour codes bornés ; déplacer les nouvelles valeurs structurées hors chaînes encodées |

Index existants : idempotency_key unique ; (lane, scope_id, created_at), cognitive_work_id, (project_id, created_at). Aucune preuve de plan d'exécution ni besoin d'index supplémentaire mesuré. Les tableaux admin (collection, provenance, scope, intervalle, modèle, line item, amount/currency/completeness) restent distincts et ne sont pas joints à une requête individuelle sans correspondance attestée.

## 4. Cartographie physique des identités et propagation

### 4.1. Identités : un concept = une portée

| Identité | Producteur / point de création | Propagation / lecteur cible | Risque à traiter |
|---|---|---|---|
| runtime lane/source SHA/build ID | Runtime et SFIA_OBS | Logs ; contexte d'observation lorsque utile | HEAD ≠ runtime ; lane absente historique |
| ownerPilotId, préparation/projet | Services D1/D2, contexte authentifié | Tour, travail, ledger, vues | Références contradictoires ou non attribuées |
| operationId du tour | conversationTurnCommands | Enveloppe des opérations et logs | Non présent dans tous les producteurs ; ne pas remplacer par génération |
| operationId autonome / parentOperationId | Propriétaire de service (réutiliser session, commande, source d'opération quand elle existe) | Frontière externe, activité/log, ledger | Éviter UUID créé après réponse comme seule identité de l'émission |
| turnId, conversationId | D3 | Activity, checkpoint, ledger | Une conversation peut contenir plusieurs travaux |
| workId, revision | Conducteur | Checkpoint, observation, détail FinOps | Révision de ressource ≠ nouveau travail |
| generationId | Nora/qualification ou WEB autonome | Usage et activité | Ne pas assimiler chaque génération à une requête |
| branchId (ALS invocationId actuel) | provider-emission-frontier.ts | Hold, snapshot, parent/child | Le contexte same réutilise cet ID ; pas une preuve d'un run() unique |
| invocationId (identité du run réellement exécuté) | Frontière de run, reprendre identité existante si unicité prouvée | Scope comptable et événements | Un run doit être identifiable même dans une branche réutilisée |
| missionId | cognitive-mission.ts | Démarrage, résultat, récupération, contexte enfant | Actuellement volatile, non transmis dans start(signal) |
| attemptId HTTP / SDK | Frontière concernée | Hold, réponse native, détail | Espaces distincts ; ne pas réutiliser un ID SDK comme identifiant de tous les appels |
| providerRequestId, providerResponseId | Fournisseur | Corrélation exacte si attestée | Peut manquer ; ne pas fabriquer de valeurs |
| sessionId/emissionAttemptId dictée | Session Realtime | Observation autonome et diagnostic | Clé d'idempotence en contient une sans la rendre lisible dans attemptId |
| identité/version ressource | Service propriétaire de lecture | Activité et diagnostic | SHA commit ≠ blob ; lecture partielle ≠ complète |
| mandat/contrat version/tentative D7/D9 | Services propriétaires | Activity, résultats et logs | Pas de relation avec un appel cognitif déduite d'un titre ou d'une date |

Le contexte de corrélation est **immutable par opération ou invocation** : ne pas muter le parent pour instrumenter l'enfant concurrent. Un contexte typé est transmis à la frontière native existante, sans créer de service de contexte parallèle à ALS. Les adaptateurs hors ALS (dictée et services autonomes) reçoivent le contexte propriétaire explicitement. Les identités exposées à l'utilisateur sont des références opaques autorisées, pas des tokens de sécurité. Les détails d'API et trace IDs restent côté diagnostic.

### 4.2. Périmètre comptable : notion distincte de la branche et du scope fournisseur

Introduire le concept de périmètre comptable (accounting scope) : ensemble d'émissions **disjoint par propriétaire comptable**, associé à une invocation réelle ou à une opération autonome. Il ne représente ni un nouvel objet métier ni un compteur de budget. Il est nécessaire parce que le store ALS partagé et ses tentatives ne sont pas une partition comptable.

- Parent Nora : une portée par run effectivement lancé ; réutiliser generationId lorsqu'il identifie sans ambiguïté ce run, sinon identité stable attribuée à son ouverture.
- Spécialiste parallèle : une portée pour son run, corrélée à missionId et parentInvocationId ; ne pas utiliser branchId comme seul identifiant de toutes les opérations annexes.
- Délégation historique séquentielle asTool, si effectivement active : qualifier si le SDK expose un sous-run distinct et sa couverture ; appliquer la même règle sans réactiver le chemin.
- WEB isolé, vision, embedding, jugement borné, dictée : portée propre à l'émission logique ou session existante. Si déclenchée par Nora, parentOperationId/invocation/mission renseignés pour attribution, sans faire entrer cette portée dans le total SDK parent une seconde fois.
- Probe : portée créée à l'émission, indépendante de l'attribution tardive au travail ; conserver le mécanisme de claim existant.
- Aucun nouvel appel facturable pour identifier un périmètre. Scope créé à la frontière avant contact ; retry réel distinct dans la même portée lorsqu'il appartient au même run/operation. Nouvelle invocation réelle = nouvelle portée. Ne jamais fabriquer une portée historique pour une ligne ancienne ambiguë.

La portée comptable est distincte du champ scopeId actuel (périmètre fournisseur). L'identité stable de portée doit être conservée dans les observations de tentative avant toute fusion ; la corrélation parent/enfant et la classification des appels auxiliaires sont conservées sur chaque record et non déduites du store courant après coup.

## 5. Chaîne parent/enfant : constat technique approfondi

### 5.1. Ce qui est démontré statiquement

| Étape / source | Comportement AS-IS vérifié | Écart |
|---|---|---|
| cognitive-mission.ts L76–207 | missionId créé ; start reçoit AbortSignal ; Agent enfant utilise modelId/effort admis ; runWithCognitiveBranchAsync ; finalOutput seul retourné | Aucun write FinOps enfant dans ce chemin ; usage du RunResult non exploité ici |
| provider-emission-frontier.ts L2578–2674 | Branche child crée invocationId distinct ; same conserve celui du parent ; campagne et guard partagés ; mergeInvocationChild fusionne tentatives, compteurs, responseUsageObserved | La fusion ne constitue pas un agrégat financier du SDK ; identité de branche non portée par HttpAttemptRecord/Snapshot |
| L141–181, L1259–1418 | Attempt stocke modèle indicatif, createdAtMs, mesures natives et responseId ; snapshot perd createdAtMs et ne porte ni mission ni rôle | Détail incomplet au moment de la corrélation ; observeEmissions inclut sharedAttempts et expose collectionComplete |
| L3146–3180, L3210–3389 | Hold réservé avant contact avec emissionId/branchId ; règlement mesure input/output ou reste incertain ; body SSE non consommé par l'observateur | Le hold est une protection, pas un coût ; pas de cache/raisonnement, attestation modèle ou périmètre comptable complet |
| cognitive-work.ts L953–1085 | Règlement idempotent et contrôle owner/lease ; incorporates évite de réadditionner une mesure dans les compteurs | Ne garantit pas écriture du ledger |
| provider-response-usage.ts L18–140 | Extraction usage natif et tool_usage WEB, réponse ID ; pas de modèle appliqué extrait | Attestation à exploiter si exposée, sinon inconnue |
| provider-usage.ts L6–82, L122–195 | Usage SDK global et requestUsageEntries ; entrées normalisées sans identité native de requête | Ordre ou cardinalité ne prouvent pas correspondance aux tentatives HTTP |
| nora-adapter.ts L1915–1969, L2056–2190 | Ferme missions, extrait RunResult parent et appelle writer avec politique parent ; échec utilise synthèse des tentatives visibles | Une synthèse d'échec peut couvrir des branches/auxiliaires ; pas de ventilation attestée par ce seul appel |
| usage-accounting.ts L719–1069 | Écrit lignes détail SDK ou agrégat ; observeEmissions ; compagnons HTTP non additifs avec métadonnées parent | Possibilité d'attribution parent incorrecte et d'absence d'usage enfant ; pas de preuve du nombre exact de tokens perdus |
| public-web-search-frontier.ts L475–479, L619–765 | Scope same, génération WEB propre, writer dédié avec parentGenerationId dans limits ; rapprochement HTTP partagé | Une opération auxiliaire sur même branche peut entrer dans le périmètre de corrélation parent ; partition à expliciter |

Le code démontre une **lacune de représentation comptable et de corrélation**, pas le montant d'une perte réelle ni le fait que chaque RunResult parent exclut ou inclut les usages enfant. La présence d'un hold réglé prouve uniquement la mesure et le règlement dans son périmètre. Les 661 requêtes Luna historiques ne sont pas une preuve d'absence de Terra ni d'un défaut causal unique. B2 reste OPEN ; aucun changement de politique.

### 5.2. Cible : frontière d'émission enrichie, scopes disjoints

1. Au lancement du run parent, fixer le contexte de portée et d'invocation ; au lancement d'une mission, transmettre missionId et le lien parent à son propre contexte, avant admission/émission. Observer le refus sans inventer d'appel.
2. Chaque réservation de tentative reçoit son identité native, branchId, accountingScopeId et rôle, modèle/effort réellement demandés depuis la requête validée si disponibles, horodatage réel de contact ; l'enregistrement de tentative conserve ces valeurs immuables jusqu'au snapshot.
3. Chaque réponse native enrichit le même record : ID, usage, attestation de modèle/effort si exposée, résultat technique et limites. Ne pas cloner/lire un flux SSE uniquement pour la télémétrie ; exploiter les événements natifs déjà disponibles côté SDK. Les appels de comptage préalable restent séparés de la génération ; ne pas déclarer leur coût sans source.
4. Capturer l'usage du RunResult enfant **avant de réduire son retour à finalOutput** ; utiliser le writer commun, pas un writer spécialiste. Le parent traite uniquement son périmètre propre. En cas d'échec/annulation, capturer les mesures natives ou holds attestés même si le résultat n'est pas récupéré. Ne pas attendre la récupération Nora pour comptabiliser un contact.
5. Les services autonomes ou auxiliaires déjà producteurs conservent leur responsabilité financière ; transmettre scope et lien parent et exclure leurs consommations de la portée de génération parent si le périmètre disjoint est démontré. Si le SDK mélange des périmètres et ne permet pas de les séparer, appliquer le traitement d'incertitude §6.3, jamais un dédoublement approximatif.
6. CloseTurnMissions conserve les règles actuelles (arrêt/rejet tardif, attente des promesses, registre volatile). Ne pas retarder la restitution par des traitements de diagnostic inutiles ; conserver le contrat de fin et les garanties de comptabilisation, mesurer le coût réel.

La réconciliation de protection reste chez cognitive-work, le writer financier chez usage-accounting et les lectures chez FinOps. Pas de nouvelle logique d'admission ni de réserve cognitive. Pas de multiplication des agents.

## 6. Contrat comptable exact

### 6.1. Unité contributive et représentation

Pour chaque portée, un seul ensemble de lignes contribue aux agrégats. Les détails et marqueurs corrélés peuvent exister, sans être additionnés. Choix de la représentation à la finalisation à partir des informations déjà disponibles :

| Cas | Représentation contributive | Informations complémentaires non additives |
|---|---|---|
| Requête autonome effectivement observée | Une ligne REQUEST par émission distincte si mesure native attribuée ; une observation incertaine si contact non résolu | Tentative, état, référence, unités |
| Run avec détail natif complet, non chevauchant et attribuable | Lignes REQUEST par émission/détail SDK attesté, sans agrégat contributif | Agrégat de contrôle et durée, si nécessaires ; ne pas les additionner |
| Run avec agrégat SDK propre fiable mais détails non appariables | Une ligne GENERATION_AGGREGATE par portée | Tentatives non additives, pas de ventilation fictive |
| Run sans agrégat fiable, mais certaines mesures natives exactes | Lignes exactes des tentatives distinctes ; inconnues représentées pour les autres contacts attestés/incertains | Couverture PARTIAL, aucun total extrapolé |
| Session autonome non assimilable à requête HTTP | Une observation de session, unité native structurée, coût estimé/partiel ou inconnu | Durée de session et statut |
| Refus avant contact / opération substituée | Aucune consommation contributive LIVE ; diagnostic ou ligne non contributive si nécessaire | Mode et raison explicites |

Un détail SDK sans ID de requête peut être contributif au périmètre du run si le SDK atteste un détail exhaustif de ce périmètre, mais ne doit pas recevoir un attemptId HTTP conjectural. Une requête et un enregistrement REQUEST ne sont pas synonymes ; ne pas fixer providerRequests=1 pour une granularité agrégée/session ou un refus. Le nombre de sessions est une mesure différente du nombre de requêtes.

L'agrégat parent et le scope enfant sont sommables seulement lorsqu'ils couvrent des émissions disjointes. Le total d'un travail est une projection, pas une nouvelle ligne contributive. Cache et raisonnement sont des sous-mesures, pas des tokens supplémentaires. Une somme de durées d'invocations n'est pas une durée d'attente. La tarification par requête (notamment seuils long-contexte) ne s'applique pas à un agrégat multi-requêtes comme si c'était une requête.

### 6.2. Sélection, dédoublonnage, écriture atomique

Recommandation physique : compléter le ledger avec accountingScopeId et accountingRole (voir §8). Le writer existant choisit la représentation de la portée puis la persiste **en transaction courte**, avec les clés idempotentes stables. Aucun coût n'est produit deux fois par deux writers distincts. Pour les nouvelles portées, utiliser une formule de clé versionnée fondée sur lane, scope stable, nature/slot d'observation et tentative/réponse attestée lorsqu'applicable ; ne pas inclure l'attribution tardive à un travail, le segment, la date d'insertion, un montant ou un état mutable. Garder la formule v2 et les mécanismes de claim pour les lignes historiques. L'ID de scope est issu du propriétaire et ne peut pas être choisi par le navigateur.

Proposition de slots (conceptuels, à intégrer à l'unique writer) :
- scope + contribution:aggregate (un seul agrégat) ;
- scope + contribution:request:<identité de tentative ou ordinal SDK stable attesté> ;
- scope + detail:attempt:<attemptId> (uniquement si le détail est utile et non déjà porté par la contribution) ;
- scope + detail:duration (si nécessaire et non portée par une ligne d'invocation) ;
- scope + contribution:session (session autonome).

Le verrou de finalisation doit être borné à la portée, pas un verrou global sur l'ensemble des usages. Utiliser une transaction courte et sérialisation des writers concurrents sur cette portée (contrainte unique existante + verrou transactionnel propriétaire ou advisory PostgreSQL local si indispensable pour empêcher deux représentations concurrentes) ; ne retenir le mécanisme exact qu'après vérification de la pile DB. Aucun appel réseau pendant la transaction. Un conflit rejoue la lecture/validation idempotente, pas l'émission. Préserver les références de probe et validations owner/lane.

L'écriture d'un lot détail + agrégat non additif est indivisible du point de vue des projections. En reprise, conserver le mode comptable choisi tant qu'aucune preuve de couverture équivalente/supérieure ne justifie une correction. Si une meilleure preuve arrive (sans émission nouvelle), transition atomique de la représentation : reclasser l'ancienne contribution en DETAIL puis insérer/compléter les nouvelles contributions dans la même transaction, conserver provenance et relation de remplacement ; aucune période visible avec les deux additions ou aucune. Ne faire ce changement que pour portées nouvelles et contrôlées, pas pour l'historique par inférence. Limiter cette transition à la réconciliation réellement nécessaire ; pas de moteur générique de correction.

### 6.3. Couverture et cas de chevauchement non résolu

- Établir le périmètre de l'agrégat natif par contrat SDK réellement installé et preuves de test. L'égalité de deux totaux ne suffit pas à établir l'identité de leurs émissions.
- Si le parent peut inclure une émission auxiliaire ou enfant et qu'il est impossible d'établir la disjonction, ne pas sommer les deux ensembles. Privilégier les observations disjointes natives attestées. Conserver l'agrégat ambigu en détail non contributif si une contribution plus sûre existe ; si seul cet agrégat est exploitable, présenter son périmètre comme partiel/incertain et ne pas ajouter le détail potentiellement inclus. Les usages non attribuables restent explicitement inconnus dans la ventilation. Aucun total prétendument exhaustif.
- Conserver par portée le mode de couverture, les nombres attestés et les limites ; les relations entre tentatives et portée sont explicites, pas un tableau non borné de traces brutes.
- Un succès provider sans usage, un échec après contact et une tentative incertaine sont différents d'un refus avant contact. Le premier peut avoir un coût inconnu ; le second aussi. Les retries réels distincts contribuent si mesurés ; un rejeu du writer non.
- La protection durable des ressources conserve les holds indépendamment des montants FinOps. Ne pas additionner reservedInput/Output, measuredInput/Output d'un hold et une observation SDK couvrant la même émission.
- Fallback de réconciliation : si le writer n'a pas persisté, exploiter seulement les mesures attestées d'un hold ou d'une réponse native dont la portée et l'absence de couverture concurrente sont établies. Sinon conserver contact/usage inconnu et limite. Une réservation seule n'est pas une preuve d'émission facturable. Ne pas convertir la réserve en estimation de consommation. Réconciliation sur les mécanismes de reprise/finalisation existants, à la demande bornée ou lors du prochain chemin propriétaire ; aucun worker permanent.
- La durabilité parfaite après crash n'est pas promise : les holds sont déjà durables pour le chemin cognitif éligible, les sessions de dictée et plusieurs chemins autonomes restent volatils. Si aucun fait durable n'est disponible après crash, marquer la couverture non établie, ne pas inventer une consommation. Ne pas ajouter une écriture avant chaque paquet audio ou un système de reprise de session pour l'observabilité. Tester perte de télémétrie distinctement de perte d'autorité.

### 6.4. Exemples déterministes d'acceptation

| Scénario fictif | Contribution attendue | Ne doit jamais se produire |
|---|---|---|
| Parent 300k, enfant 200k, scopes disjoints | 500k, ventilation 300k/200k | Agrégat parent 500k + enfant 200k |
| Parent agrégat 300k et 3 détails attestés de 100k couvrant les mêmes requêtes | 300k, une seule représentation additive | 600k |
| Parent 300k et WEB 20k, disjonction attestée | 320k + frais WEB si attestés, sinon PARTIAL | Deux fois les 20k |
| Parent 300k et détail enfant 200k, relation inconnue | Total de couverture explicitement partielle, pas de somme arbitraire | Afficher 500k comme total connu |
| Child réussit mais résultat jamais récupéré | Usages child conservés, récupération non attestée | Coût 0 car résultat rejeté |
| Tentative A échoue après contact, B réussit | A usage connu/inconnu + B observée, deux tentatives réelles | A effacée ou B dupliquée par replay |
| Probe consommé ultérieurement par un travail | Même portée/lignes, attribution complétée avec droits | Deux coûts de probe |
| Crash après contact et avant writer | Hold engagé/mesure si attestée, état inconnu/partiel, réconciliation sans réémission | Assimiler réserve à coût ou réappeler fournisseur |
| Dictée 60 s de PCM et 90 s de session | Audio 60 s calculés, session 90 s, estimation partielle | 90 s facturées par hypothèse ; providerRequests=1 inventé |
| Session substituée | Non contributive LIVE ; diagnostic mode substitué | Inflation des usages LIVE |

## 7. Producteurs, mesures et corrections nécessaires

La granularité retenue est celle de l'opération effectivement utile et mesurable. Ce tableau complète la cartographie, sans prévoir de journalisation de chaque appel interne. Les états refus/erreur et les usages inconnus sont représentés, mais pas de coût fictif.

| Producteur / chemin | Mesure et stockage actuels | Cible minimale et qualité |
|---|---|---|
| nora-adapter / provider-usage / frontier | RunResult, snapshots HTTP, usage-accounting, holds | Scope par run, modèle/effort demandé réellement observé, attestation si réponse, partition et limites ; pas de nouvelle génération |
| cognitive-mission / délégation | Registre volatile, branche child, finalOutput, holds partagés | Propager mission/invocation, usage enfant au writer existant, événements de cycle bornés |
| Probes/qualifications | Génération et claim tardif, usage-accounting L463–525 et nora-adapter L2508–2659 | Préserver stable emission/claim, distinguer opération et génération, aucune duplication en rattachement |
| bounded-judgment L338–540 | usage.model repris de la demande, writer succès, attemptId créé après coup | Attestation réelle ou UNVERIFIED, scope avant contact, refus/échec/usage inconnu, attribution propriétaire si disponible |
| composer-dictation-session L942–1012 | WSS, pcmBytes et durée de connexion dans limitsJson ; coût estimé 0,017 USD/min PCM ; attemptId utilisé uniquement dans clé | Persister attemptId/sessionId, audioBytes et audioDurationMs dérivé, durationMs session, statut détaillé, modelApplied issu de session.updated si réellement communiqué ; pas d'audio brut ni tokens fictifs |
| public-web-search-frontier L648–765 | runResult direct, frais WEB non couverts, WEB_SEARCH_NUM_REQUESTS dans limitsJson, parentGenerationId textuel | Mesure native recherche si présente, portée WEB et parent structurés, model/effort attestés si disponibles ; recherche ≠ source ouverte/lue |
| derived-embedding-service L62–119, 236–316, 485–568 | query/rebuild/upsert, inputTokens depuis total_tokens, output 0, modèle demandé copié appliqué, query utilise tokens absent → 0 en retour | Préserver null si usage inconnu dans mesure, output non applicable ou zéro attesté selon sémantique ; modèle appliqué uniquement attesté ; clés stables avant émission, attribution, chaque batch distinct ; ne pas recompter réutilisation |
| document-vision-punctual L34–135 | Responses, usage input/output, model demandé recopié, pas d'attribution dans writer, attemptId créé après réponse | Context propriétaire depuis appelant, attemptId avant contact, usage natif/model attesté si présent, erreur et inconnu ; ne pas journaliser bytes, prompt, document ou fichier fournisseur |
| D4 et documents | Effets propriétaires, qualification, provenance, consultation | Faits significatifs, source/version/volume/limites ; coût IA seulement depuis producteur réel |
| GitHub D9 / lectures et mutations | Faits Git, tentatives/commandes, références de publication et logs | Requête/durée/résultat/limite et relation source ; pas de ledger financier pour coût non exposé ; droits inchangés |
| Cursor SDK D7/D8 | Tentatives, supervision, restitutions, événements | Mission/tentative/contrat exacts, état/durée attestés et erreurs, tokens/coût/modèles internes UNKNOWN sauf preuve SDK |
| AUTH, API, DB, cache, fichiers, collecte | Vérités propriétaires, logs et métriques natives disponibles | Diagnostic des frontières critiques, agrégation des nominales à haute fréquence ; pas de coût par requête SQL inventé |
| Admin usage/costs | provider_admin_collection_runs, snapshots | Conserver provenance et intervalle, statut de collecte/permissions, fraîcheur et comparaison indépendante |

Attention supplémentaire : recordProviderUsageObservation L628–657 utilise le costCoverage fourni **avec** estimatedCostUsd explicitement fourni ; sinon calcule le tarif et sa propre couverture. Un producteur qui ne transmet que PARTIAL ne garantit donc pas cette limite. La cible doit préserver les limites justifiées lors de toute fusion de couverture (une mesure partielle ne devient pas KNOWN par le calculateur). Éviter de transformer les messages d'erreur bruts en errorCategory ; classification bornée, pas de données sensibles.

### 7.1. Contrat des unités et de l'attestation

Les champs tokens restent spécifiques aux tokens. Les nouvelles mesures non-token (audioDurationMs, audioBytes, webSearchRequests, readBytes/readChars si applicables) sont des valeurs numériques structurées, unitaires, nullable, jamais encodées uniquement dans limitsJson. La durée de session n'est pas automatiquement la durée d'audio reçu ou facturable. Pour la dictée, distinguer PCM accepté par Studio, PCM envoyé/confirmé si accessible, et usage facturé si attesté. En l'absence de cette dernière mesure, l'estimation historique reste PARTIAL. Aucun tarif actuel confirmé par cette conception.

Les mesures d'infrastructure, GitHub/Cursor et de lecture sont utiles au diagnostic même sans coût direct établi. Ne pas ajouter de ligne financière pour chaque consultation ou événement technique. Les montants estimés restent décimaux jusqu'à l'affichage. Ne jamais appliquer le tarif demandé comme preuve de la ressource appliquée. Les alias et libellés produit (Luna/Terra/Sol) sont des projections du catalogue, pas des IDs natifs inventés. Le modèle ou effort appliqué nécessite une attestation explicite distincte de la demande et de la politique ; UNVERIFIED/null pour historique non attesté. Si la réponse expose un modèle, le préserver avec sa provenance ; si elle ne confirme pas l'effort, celui-ci reste non vérifié. Pas de récupération spéculative via API supplémentaire.

### 7.2. Couverture : orthogonale au résultat et au prix

| Axe | Valeurs cibles / interprétation |
|---|---|
| Contact / émission | Non émis attesté, contact confirmé, incertain, inconnu ; reprendre états frontière |
| Résultat opération | Réussi, refusé, échoué, interrompu, partiel/inconnu selon propriétaire ; ne pas inventer un état de travail |
| Mesure | DIRECT_MEASURED (valeur native), DERIVED (calcul déterministe avec source), PARTIAL, UNKNOWN, NOT_APPLICABLE |
| Attribution | EXACT (relation attestée), PARTIAL (rattachement partiel), UNATTRIBUTED, CONFLICT |
| Complétude de population | COMPLETE seulement si recensement indépendant et périmètre démontrés ; PARTIAL/UNKNOWN sinon |
| Estimation financière | KNOWN/PARTIAL/UNKNOWN selon sémantique existante ; KNOWN = estimation complète dans le périmètre, jamais facture |
| Mode d'exécution | LIVE/REAL, SCRIPTED/SUBSTITUTED, UNKNOWN selon observation native ; jamais déduit du seul nom de lane |
| Fraîcheur | occurredAt, recordedAt, collectedAt selon source ; délai/limites explicités |

Aucune mesure manquante ne devient 0. Un coût observé peut être 0 uniquement si la source et l'unité l'établissent. Les pourcentages calculés sur les observations recensées restent relatifs à leur dénominateur ; séparer couverture des émissions, mesure des requêtes recensées, attribution, estimation financière et fraîcheur. Pas de score unique de confiance opaque.

## 8. Modèle physique cible minimal — décision proposée

### 8.1. Comparaison

| Option | Analyse | Disposition |
|---|---|---|
| Logs seuls / jointure tardive par horodatage | 14 jours, pas de causalité certaine ni historique financier | Non retenu |
| Tout mettre dans limitsJson ou detailJson libre | Valeurs numériques et clés non typées, filtres et agrégations fragiles | Non retenu comme contrat durable |
| Colonnes spécifiques pour chaque service + tables missions/invocations | Rigidité, duplication et nouvelle maintenance ; pas de nécessité pour toutes les mesures | Non retenu à ce stade |
| Extensions ciblées du ledger + détail d'activité versionné + propagation contextuelle | Identité et sélection comptable requêtables, mesures hétérogènes structurées, propriétaires conservés | **Recommandé** |

### 8.2. Proposition de DDL logique, non exécuté

Ajouter **quatre colonnes nullable à provider_usage_observations uniquement** (noms candidats selon convention du dépôt) :

| Champ TS / SQL | Type candidat | Nécessité |
|---|---|---|
| accountingScopeId / accounting_scope_id | text nullable | Regrouper les contributions/détails d'un run/opération sans ambiguïté ; stable malgré attribution tardive |
| accountingRole / accounting_role | text nullable ; CONTRIBUTION ou DETAIL pour écritures nouvelles | Sélection additive opposable ; DETAIL pour corrélation, durée seule, contrôle ou substitution/non-contact ; raison dans contexte |
| observedAt / observed_at | timestamptz nullable | Instant/période de consommation effectivement observé, distinct de createdAt d'insertion ; filtre temporel et rapprochement |
| observationContext / observation_context | jsonb nullable ; version typée et allowlist | Conserver causalité, provenance, unités annexes et limites structurées sans multiplier les colonnes |

Ces quatre champs constituent la préférence de conception, pas une migration déjà décidée. Aucun NOT NULL rétroactif, aucun default qui fabrique un fait historique, aucune nouvelle table, aucune suppression/renommage de colonne, aucun ajout de FK vers registre volatile. Les nouvelles écritures migrées doivent renseigner scope/role/context ensemble ; observedAt peut rester null si inconnu. Valider à l'entrée et dans les projections ; CHECK nullable/enum seulement si cohérent avec les conventions et la compatibilité déployée. Un scope connu doit avoir un owner valide lorsqu'il est attribué au produit. Conserver les index existants. Un seul index candidat (lane, accounting_scope_id) pour finalisation/reconciliation et détail exact, à confirmer sur requêtes/EXPLAIN ; index de période/owner supplémentaire uniquement si le plan le justifie. Ne pas indexer chaque clé JSON, ne pas ajouter de vue matérialisée ou cache de comptage par défaut.

Le rôle est explicite plutôt qu'une simple convention de limites : le ledger sait quelles lignes nouvelles sont additives sans parser des libellés. L'ancien filtre HTTP_ATTEMPT_CORRELATION_ONLY ne suffit pas à traiter toutes les représentations. Maintenir les anciennes exclusions et GENERATION_DURATION_ONLY pour la compatibilité ; les détails substitués/refusés restent non contributifs LIVE. Une écriture nouvelle classée DETAIL ne doit jamais entrer dans un calcul financier même si elle porte des tokens de contrôle. Les requêtes d'observation incomplètes peuvent être CONTRIBUTION avec mesures null, afin de ne pas masquer une émission possible.

REQUEST et GENERATION_AGGREGATE restent les granularités de base. Pour la dictée, proposer une valeur SERVICE_SESSION dans le champ texte existant et ses types/lecteurs si nécessaire pour rendre explicite la sémantique ; ce n'est pas un DDL supplémentaire. Les anciennes lignes dictée REQUEST restent historiques, ne pas les transformer en requêtes OpenAI attestées. Autres services autonomes gardent leur unité physique si cohérente.

### 8.3. Structure candidate de observationContext (JSONB borné)

```ts
type ObservationContextV1 = {
  version: 1;
  mode: "LIVE" | "SUBSTITUTED" | "UNKNOWN"; // adapté à la provenance native
  actor: "NORA" | "SPECIALIST" | "STUDIO" | "UNKNOWN";
  operationId?: string;
  parentOperationId?: string;
  invocationId?: string;
  parentInvocationId?: string;
  branchId?: string; // ALS : différent de l'identité de run
  missionId?: string;
  sessionId?: string; // session technique de service, jamais cookie/credential
  providerRequestId?: string;
  startedAt?: string; endedAt?: string; // UTC observé
  runtime?: { sourceSha?: string; buildId?: string };
  contact: "NONE" | "CONFIRMED" | "UNCERTAIN" | "UNKNOWN";
  attribution: "EXACT" | "PARTIAL" | "UNATTRIBUTED" | "CONFLICT";
  basis: "NATIVE_REQUEST" | "SDK_REQUEST_DETAIL" | "SDK_RUN_AGGREGATE"
       | "NATIVE_PARTIAL" | "SERVICE_SESSION" | "HOLD_RECONCILIATION"
       | "CORRELATION" | "UNKNOWN";
  coverage: "COMPLETE" | "PARTIAL" | "UNKNOWN"; // périmètre explicitement défini
  // Counts may be null; not derived from number of ledger rows.
  expectedEmissions?: number | null;
  observedEmissions?: number | null;
  measurementProvenance?: {
    tokens?: "PROVIDER" | "SDK" | "HOLD" | "UNAVAILABLE";
    modelApplied?: "PROVIDER_RESPONSE" | "PROVIDER_SESSION" | "UNAVAILABLE";
    effortApplied?: "PROVIDER_RESPONSE" | "UNAVAILABLE";
  };
  admitted?: { model?: string; effort?: string }; // seulement décision attestée
  serviceMeasures?: {
    audioBytes?: number | null;
    audioDurationMs?: number | null;
    audioBasis?: "PCM_ACCEPTED" | "PCM_SENT" | "PROVIDER_REPORTED";
    webSearchRequests?: number | null;
    webSearchBasis?: "PROVIDER_TOOL_USAGE" | "UNAVAILABLE";
    sessionOutcome?: "SUCCEEDED" | "PARTIAL" | "CANCELLED" | "FAILED" | "EXPIRED" | "UNKNOWN";
  };
  detailReason?: "ATTEMPT_CORRELATION" | "DURATION_ONLY" | "CONTROL_AGGREGATE"
              | "SUPERSEDED_REPRESENTATION" | "SUBSTITUTED" | "NO_CONTACT"
              | "OVERLAP_UNRESOLVED";
  supersedesObservationId?: string; // uniquement si relation exacte
};
```

Contrat d'exemple à adapter aux types existants, pas de nouveau framework de sérialisation. Les IDs, timestamps et valeurs sont validés, numériques finis non négatifs selon unité, longueurs bornées, enums allowlist. Aucun champ arbitrary metadata, prompt, message brut, corps de requête/réponse, payload audio ou secret. Ne pas recopier les colonnes existantes (owner, work, turn, model, tokens, cost, status, attemptId, responseId). L'information d'admission est utile seulement si elle n'est pas déjà accessible par un événement référencé ; pas de duplication systématique. Pour chaque famille, les champs non applicables restent absents/null. Les champs diagnostic à forte cardinalité ne sont pas des dimensions publiques. La relation de portée est la source de regroupement ; aucun tableau arbitraire de centaines de corps d'appels.

### 8.4. Activité, checkpoints, holds, logs : extensions sans DDL

| Structure | Extension proposée | Garantie |
|---|---|---|
| nora_activity_events.detailJson | Contrat discriminé versionné de faits : operationId, parentOperationId, workId si relation attestée, invocationId, missionId/role, scopeId comptable nommé accountingScopeId, occurredAt, stage/résultat/provenance, refs et mesures utiles bornées | Utiliser sequence/turn existants ; aucune table mission ; pas d'objet libre exposé ; génération/phase/nature/status existants conservés |
| cognitive_work_checkpoints | Lecture sélective des propositions et révisions ; pas de copie entière dans activité/log | Les révisions déjà persistées sont exploitées ; une proposition non checkpointée nécessite un fait ciblé si observable |
| resourcesJson.emissionHolds | Si nécessaire, enrichir le hold de la référence immuable accountingScopeId (et seulement des références essentielles pour réconciliation) au moment de la réservation ; branchId/emissionId existants | Pas de changement de phase, de montant, de budget, de lease ou de settlement ; ne pas copier un second ledger dans les ressources |
| SFIA_OBS | Enrichissement allowlist par références operation/parent, work/turn, scope/invocation/mission et faits observés, selon utilité | Pas de logs bruts ; rétention 14 jours inchangée ; catégories et clés versionnées |
| provider_admin_* | Aucune modification physique prévue | Conserver provenance, scope, intervalle et fraîcheur |

Les événements de mission et d'allocation utiles pour l'historique peuvent utiliser l'activité durable du tour, déjà existante. Observer les propositions à l'émission réelle de qualification, les admissions/refus au propriétaire et les frontières d'invocation ; ne pas attendre une qualification ultérieure pour constater une proposition effacée. Une trace de proposition et un checkpoint ne sont pas deux propositions distinctes. En priorité relier la révision/identité attestée. Distinguer proposition, admission, maintien, non-consommation attestée et inconnu. Préserver les mécanismes D4 knowledgeEffects/capitalisationAttempted et la réconciliation ; compléter uniquement les faits qui manquent pour relier consultation, intention, admission, effet. Aucun nouveau journal métier.

Cycle mission : demande → admission/refus → démarrage constaté → résultat disponible/échec/interruption → récupération ou abandon/non récupéré attesté. Le résultat et son contenu restent volatils selon décision 08/12 ; seule la trace utile est durable. Ne pas déduire arrêt effectif d'un abort demandé. Le parent peut continuer : corréler les intervalles réels, ne pas imposer de séquence artificielle. Pas d'event sourcing de la machine d'états.

## 9. Compatibilité, historique et migration

La préférence est une **migration additive unique et ciblée** si Morris valide le modèle physique. Vérifier la révision active, les migrations et le schéma réellement utilisés dans DEV avant modification ; le numéro et nom exacts de migration seront ceux des conventions du dépôt à la construction. Le delta doit inclure schéma, migration, types/writers/lecteurs, tests et documentation dans le même ensemble. Ne pas créer de table parallèle pour migrer les anciennes lignes.

1. Sauvegarder et vérifier l'identité des données selon ENV-01 ; valider sur DEV d'abord. Migration nullable compatible avec anciens records. Aucune suppression et aucune réécriture financière historique.
2. Déployer l'écriture et lecture compatibles : anciennes lignes accountingRole null utilisent la sémantique historique existante (exclusions HTTP/durée ; mode/prix inconnus signalés), nouvelles lignes appliquent le contrat scope/rôle strict. Ne pas inventer d'invocation/mission, observedAt ou modèle appliqué historique. Les lignes anciennes sans lane restent à traiter selon périmètre historique vérifié, jamais assimilées à une preuve d'isolation.
3. Conserver l'idempotence v2 ; éviter qu'un retry d'une génération antérieure au changement crée aussi une portée v3 contributive. Définir la frontière de cutover par identité de run/émission déjà engagée ; lire/réconcilier la ligne antérieure sans nouvel appel. Si correspondance incertaine, ne pas réémettre ni créer de second coût. Pas de conversion massive de limitsJson en colonnes, mais lecture historique bornée des mesures anciennes si format connu et provenance explicite.
4. Les projections temporelles doivent distinguer observedAt de createdAt. Pour historique sans instant d'émission, utiliser createdAt uniquement comme base historique d'enregistrement signalée, pas une attestation de temps fournisseur ; comparer au fournisseur seulement si la fenêtre et la base temporelle sont compatibles.
5. Rollback : conserver la migration additive si retour au code précédent compatible, ne pas supprimer des données nouvelles. **Attention :** l'ancien lecteur ignore accountingRole ; avant rollback code, vérifier que les nouveaux DETAIL possèdent également les marqueurs historiques pertinents non additifs et qu'aucun double comptage ne devient visible. Si la représentation nouvelle n'est pas compatible avec l'ancien lecteur, bloquer le rollback aveugle et préparer un chemin sûr de lecture/désactivation sous GO Morris ; pas de downgrade destructif automatique.
6. Tests PG : ancien et nouveau format mélangés, transaction d'écriture, concurrence et unicité, réattribution, projection, rollback-compatible, maintien des effectifs et historiques. Aucun claim de restauration réussie sans exercice. Pas de migration RECETTE/STABLE sous ce mandat documentaire.

## 10. Contrats de lecture communs — données réellement exploitables

Les contrats ci-dessous définissent la **donnée** et sa qualité, pas les DTO définitifs de l'UX ni des routes supplémentaires. Réutiliser les services existants : activity-projection.ts, activity-labels.ts, services de conversation/réalisation et domaine finops. Ne pas créer de service de lecture universel. Les deux futurs ensembles auront des projections spécialisées reposant sur le même socle.

### 10.1. Matrice de disponibilité

EXISTING = champ/source présente et chemin statique identifié ; EXTEND = complément nécessaire ; PARTIAL = disponibilité ou corrélation insuffisante ; UNKNOWN = fournisseur/runtime non vérifié ; N/A = non pertinent. Aucune de ces valeurs ne prouve disponibilité dans chaque travail historique.

| Donnée | Source physique actuelle | AS-IS | Cible / propriétaire | LIVE | FinOps |
|---|---|---|---|---|---|
| Objectif, travail et état | cognitive_works | EXISTING | Projection état propriétaire + activité réelle | Oui | Oui |
| Interaction et tour | conversation_turn_commands, messages | EXISTING | Référence exacte, droits | Oui | Détail |
| Relation travail/tour | checkpoints, résultats/rattachements | PARTIAL | Joindre uniquement lien attesté ; nouveau détail workId si utile | Oui | Oui |
| Progression et opération | nora_activity_events, sequence, phase/nature/status | EXISTING/PARTIAL | Détail typé, état réel et source | Oui | Détail |
| Occurrence et durée | createdAt, traces, durationMs, createdAtMs | PARTIAL | Occurrence/intervalle distinct de collecte ; pas de timestamp fictif | Oui | Oui |
| Invocation / mission / rôle | ALS, registry, hold.branchId | PARTIAL | Propagation scope/mission/invocation ; événement durable utile | Oui | Oui |
| Chevauchement | registre et horaires partiels | EXTEND | Intervalles observés par acteur ; pas de somme des durées | Oui | Oui |
| Mission terminée / récupérée | registry volatile | PARTIAL | Faits distincts, pas de contenu intermédiaire durable | Oui | Détail |
| Proposition d'allocation | payload checkpoint/qualification, état courant | PARTIAL | Événement de proposition réellement observée + référence ; history | Selon détail | Oui |
| Admission/refus/maintien | cognitive-policy, allocationTrace en contexte | PARTIAL | Codes propriétaire et frontière ; pas de nouvelle règle | Selon détail | Oui |
| Ressource demandée | policy et ledger, modelHint | EXISTING/PARTIAL | Observer la demande à la frontière, y compris enfant | Oui | Oui |
| Ressource appliquée | ledger, réponse fournisseur selon API | UNKNOWN/PARTIAL | Attestation ou UNVERIFIED ; provenance | Si utile | Oui |
| Tokens et cache/raisonnement | SDK, native, ledger | PARTIAL | Scope comptable et couverture, unités | Synthèse éventuelle | Oui |
| Nombre de requêtes | SDK, frontier, ledger | PARTIAL | Recensement et mesures distingués, appels auxiliaires séparés | Selon détail | Oui |
| Durée audio / session | limitsJson dictée | PARTIAL | Mesures numériques et statut de session, scope autonome | N/A Nora | Oui |
| Nombre de recherches WEB | tool_usage / limites texte | PARTIAL | Nombre natif si attesté, frais séparés | Consultation | Oui |
| Embeddings/vision | producteurs usage | PARTIAL | Attribution et mesure native, modèle non affirmé | Selon opération | Oui |
| Consultation/lecture effective | services D4/D9 et références, activité | PARTIAL | Identité/version/volume/résultat attestés | Oui | Selon coût |
| Capitalisation D4 | qualification, knowledgeEffects, propriétaire D4 | PARTIAL | Proposition/admission/effet distincts | Oui | Détail si usage |
| Réalisation Cursor | effectAttempts, interventions, contrats, handoffs, qualifications | EXISTING/PARTIAL | État et preuve propriétaire ; accès selon droit | Surfaces applicables | Mesure accessible |
| Coût estimé et tarif | ledger et catalogue | PARTIAL | Exactitude de périmètre, décimal, tarif/version, couverture | N/A | Oui |
| Coût fournisseur | admin snapshots | PARTIAL/UNKNOWN | Comparabilité et fraîcheur, périmètre autorisé | N/A | Oui |
| Travail suspendu ou ouvert | cognitive_works.status | EXISTING | Ne pas afficher comme génération active | Oui | Oui |
| Limites et erreurs | états/limitsJson/logs | PARTIAL | Codes fonctionnels et catégories autorisées, inconnues | Oui | Oui |
| Identifiants techniques bruts / logs | SFIA_OBS et références | PARTIAL | Diagnostic borné, droits, rétention | N/A brut | N/A brut |

### 10.2. Lecture LIVE : contrat candidat de projection

Routes existantes : /api/projects/[projectId]/turns/[turnCommandId]/activity et /api/preparations/[preparationId]/turns/[turnCommandId]/activity ; listActivityEvents L186–236 fournit turnStatus, generationId, événements ordonnés et afterSequence. Préserver le curseur existant et l'authentification. Un événement arrive dans l'ordre de persistance du tour ; occurrence et séquence sont distinctes. La chronologie multi-branche ne se déduit pas de sequence seule.

Proposition d'enveloppe de lecture (extension compatible, sans nouveaux endpoints présupposés) :

```ts
type ActivityRead = {
  turnId: string;
  workRef?: string;
  objective?: string; // propriétaire, pas résumé IA supplémentaire
  turnStatus: string; workStatus?: string;
  activeExecution: "ACTIVE" | "INACTIVE" | "UNKNOWN"; // fait établi, pas dérivé d'OPEN seul
  lastObservedAt: string | null;
  lastRecordedAt: string | null;
  coverage: "COMPLETE" | "PARTIAL" | "UNKNOWN";
  events: Array<{
    id: string; sequence: number;
    occurredAt: string | null; recordedAt: string;
    operationRef?: string; parentOperationRef?: string;
    invocationRef?: string; missionRef?: string;
    actor: "NORA" | "SPECIALIST" | "STUDIO" | "UNKNOWN";
    phase: string; nature: string; status: string;
    label: string; resultCategory?: string;
    resource?: { requested?: string; applied?: string; appliedVerified: boolean };
    durationMs?: number | null;
    sourceRef?: string; limits: string[];
  }>;
  nextAfterSequence: number | null;
  hasMore: boolean;
};
```

Les champs de projection sont candidats ; réutiliser les noms/DTO existants lorsqu'ils portent la même sémantique. Les références sont filtrées par droits ; pas de renvoi de detailJson libre ou de secrets. L'état du travail et l'activité d'exécution restent distincts ; ne pas présenter une suspension comme un Runner actif. Les intervalles de mission et d'invocation proviennent des faits typés, un intervalle sans fin reste ouvert ou inconnu selon l'état attesté. Ne jamais inventer un taux d'avancement. L'accès historique exploite les événements par tour et les liens exacts au travail, pas une recherche globale de logs. Retour incrémental borné avec ordre stable et curseur monotone ; limite par page à définir avec l'UX et mesures, sans perte silencieuse ; pas de sondage de l'intégralité du ledger à chaque rafraîchissement LIVE. Utiliser les événements natifs déjà produits ; fréquence/transport UI à qualifier dans l'ensemble 2, pas de nouveau système push par défaut.

### 10.3. Lecture FinOps : contrat candidat de projection

Routes existantes : /api/finops/summary, /api/finops/works, /api/finops/works/[workId]. usage-read-service.ts L43–93 filtre owner/lane/période/projet ; L249–299 DTO global/réconciliation ; L687–969 liste/détail. Le détail actuel regroupe par segment et reprend le modèle de la première ligne ; corriger cette représentation sans supprimer l'identité historique. Le socle doit fournir les données ; le futur ensemble 3 réalisera les projections et l'UX adaptées.

Contrat commun de mesure :

```ts
type ObservedMeasure = {
  value: number | null; // decimal string pour USD dans les DTO financiers
  unit: "TOKENS" | "REQUESTS" | "SESSIONS" | "MS" | "BYTES" | "CHARS" | "USD";
  quality: "MEASURED" | "DERIVED" | "PARTIAL" | "UNKNOWN" | "NOT_APPLICABLE";
  population: "COMPLETE" | "PARTIAL" | "UNKNOWN";
  provenance: string; limits: string[];
};
```

Il s'agit d'une sémantique commune, pas d'un remplacement obligatoire de MeasuredValue existant. Préserver les états empty/unknown/partial/known adaptés aux projections et fournir provenance/unité. Les coûts utilisent les décimaux et la devise explicite ; ne pas convertir une inconnue en zéro.

| Projection | Grain et entrée | Sources et résultat attendu |
|---|---|---|
| Résumé global | Pilote/lane, fenêtre UTC explicite, projet/préparation/service/ressource facultatifs | Contributions uniquement ; usages par unités distinctes ; montants estimés, couverture et dénominateurs ; réconciliation admin séparée |
| Liste des travaux | WorkId et état propriétaire, pagination stable | Agrégats des contributions rattachées, date de dernière observation, état OPEN/RUNNING/SUSPENDED/terminal distingué ; actif seulement attesté |
| Services autonomes | Portée/session/opération sans workId, période et espace autorisés | Dictée, indexation, vision/embeddings autonomes et autres catégories ; ne pas ranger toute absence de workId dans anomalie |
| Détail travail | WorkId exact, scope, invocation/mission et opérations | Chronologie et identités établies, contributions par acteur/ressource/service, tentatives non additives, états/limites ; ancien segment mixte explicitement mixte ou inconnu |
| Qualité des usages | Périmètre et période, compteurs de population | Recensement, mesure, attribution, estimation, inconnues et fraîcheur indépendants |
| Réconciliation fournisseur | Périmètre, fenêtre, devise et provenance compatibles | Montants Studio vs fournisseur non additifs, delta seulement si comparabilité le permet ; limites/fraîcheur |

Pour un travail, le grain principal d'analyse devient le périmètre d'invocation/opération réellement identifiable ; garder le segment historique comme information secondaire. La liste ne doit pas faire passer tous les travaux ouverts pour actifs. Le total du travail est l'agrégat des contributions disjointes, pas la somme des groupes de lecture et de leurs sous-totaux. Distinguer dépenses de travail, services autonomes et non attribués, sans double comptage entre catégories. La recherche/filtre modèle doit séparer demandé/appliqué vérifié et inconnu ; un agrégat mixte non ventilable ne peut être attribué à un modèle unique. Périodes, unités et provenance explicites, comparaison UTC et base temporelle cohérente.

### 10.4. Diagnostic et accès

Réutiliser queryObsByOperationId, sources propriétaires et lecture bornée des observations ; corrélation par identités établies (scope/attempt/mission/operation), pas par proximité temporelle. Le diagnostic peut retrouver une trace technique ou une limite, sans accès direct du Pilote aux logs bruts, aux identifiants de sécurité ou aux autres projets. Un périmètre non attribué au Pilote n'est pas automatiquement affichable : conserver les restrictions actuelles, qualifier les usages non attribués dans un espace diagnostic autorisé si nécessaire. Les snapshots admin ne deviennent pas des données individuelles sans preuve de périmètre. Aucun changement de rôle ni ouverture de console admin dans le socle.

## 11. Logs, sécurité et performance

### 11.1. Instrumentation ciblée et sobriété

| Point de code / risque statique | Conception proposée | Preuve |
|---|---|---|
| appendActivityEvent L92–145 verrouille le tour puis récupère toutes les séquences ordonnées | Lire uniquement la dernière via ordre descendant/limit 1 ou équivalent sous verrou existant, si plan et tests confirment ; ne pas modifier fencing | Concurrence PG, séquence unique, mesure avant/après |
| listActivityEvents renvoie toutes les lignes après cursor | Pagination bornée/incrémentale, pas de lecture du ledger dans chaque poll | Pas de perte/duplication, latence et volume |
| emitObs appendFileSync et double sortie éventuelle | Mesurer I/O ; réduire le bruit, réutiliser allowlist ; ne pas introduire file d'attente ou worker sans preuve | Temps par événement, volume, comportement en panne |
| usage writer et compagnons HTTP | Écriture uniquement des contributions/détails utiles ; transaction courte par scope ; pas de query globale par tentative | Compteurs d'écritures, temps de transaction, exactitude |
| holds et règlement | Préserver garanties et propriétaire ; enrichir uniquement référence nécessaire | Tests ressource/lease et crash |
| Observations concurrentes | Contexte immutable par invocation, pas de verrou global, durée et chevauchement attestés | Parent/enfant concurrent sans contention ajoutée disproportionnée |
| Agrégations et filtres | Réutiliser index et relations existantes, paginer, agrégations sur période filtrée ; pas de copie globale/scan des logs pour l'UI | EXPLAIN et latence p50/p95 représentatives |
| Dictée/WEB/embeddings/vision | Observation par session/émission/lot, pas par paquet, token ou caractère ; aucun appel supplémentaire | Mesures et nombre d'émissions inchangés par instrumentation |

Ne pas confondre durabilité indispensable (réservation, autorité, effet, règlement) et télémétrie auxiliaire. L'échec d'une observation auxiliaire ne doit pas bloquer inutilement l'opération indépendante ; la qualité/absence doit être visible, pas une réussite inventée. Ne pas rendre les écritures d'autorité best-effort. Éviter les contentions de transactions longues, éviter d'attendre un fournisseur pour enregistrer un log. Le premier ensemble devra mesurer les frais propres au socle avant/après (même scénario, profil et lane, variation fournisseur séparée), écritures/volume, p50/p95, contention, I/O, coût de projection, aucune nouvelle génération dédiée. Définir seuils à partir de baseline et présenter les écarts ; pas de benchmark fictif.

### 11.2. Sécurité et rétention

- Scope/owner/lane établis côté serveur et vérifiés à chaque projection. Maintenir les refus d'accès projet/préparation/travail et les droits des sources. En cas de conflit d'attribution, ne pas élargir le droit ni exposer les faits d'un autre projet. Réutiliser effectiveFinOpsProjectId et les contrôles de claim ; tester les cas NULL historiques.
- Aucun secret, token d'accès, clientTurnKey, ownerToken, cookie, audio, bytes base64, prompt, document ou sortie brute dans les nouveaux contextes. Les codes d'erreur sont classés et filtrés. Ne pas propager de chaîne d'exception contenant des URL authentifiées ; allowlist également pour detailJson et DTO.
- Ne pas exposer l'intégralité des checkpoints/stateJson ou resourcesJson : projection sélective des faits utiles, pas de contenu de raisonnement privé.
- Les références techniques sont bornées et réservées au diagnostic autorisé. Les contenus métiers restent chez leur propriétaire avec sa politique de conservation. Rétention fichier SFIA_OBS 14 jours par lane maintenue ; aucune promesse de conservation illimitée ni extension de la rétention sans décision. Les usages durables et les faits d'activité nécessaires sont soumis aux politiques DATA-01 existantes ; vérifier leur comportement et volumes avant d'établir une nouvelle durée. Aucune exportation externe supplémentaire.
- Mode substitué/fixture distinct de LIVE, source et runtime réellement identifiés si possible, inconnue si non observée. Ne pas mélanger preuves ou coûts de test et usage réel.

## 12. Contrat de construction et impacts

### 12.1. Ensemble 1 — socle (après arbitrages et GO)

| Sous-capacité intégrée | Fichiers propriétaires à considérer (non liste de modifications autorisées) | Sortie |
|---|---|---|
| Corrélation | provider-emission-frontier, nora-adapter, cognitive-mission/delegation, producteurs directs et types | Contexte stable par portée, tentative et acteur ; causalité préservée |
| Comptabilisation | usage-accounting, provider-usage, provider-response-usage, cognitive-work pour références de holds, schéma/migration si GO | Contribution unique et couverture honnête, enfant et auxiliaires séparés |
| Producteurs annexes | composer-dictation-session, public-web-search-frontier, derived-embedding-service, document-vision-punctual, bounded-judgment, probes | Unités structurées, attestation, attribution, erreurs |
| Activité et faits | activity-projection, conversation/service, run-nora-cognitive-turn, policy et hooks existants | Données typées et événements utiles, pas de changement cognitif |
| Diagnostic | observability.ts, instrumentation/tracing et frontières critiques | Corrélations bornées, états/limites, redaction et coût maîtrisé |
| Lecture commune | finops/usage-projection, usage-read-service, finops-reconciliation, activity-projection et routes existantes si nécessaire | Contrat de disponibilité et compatibilité, pas de refonte visuelle |

Les chemins sont des points d'appui, pas un mandat Cursor. La validation de la représentation comptable et le contrôle de migration doivent être intégrés au même lot de socle avec code/tests/doc/preuves. Ne pas fractionner en micro-cycles artificiels ; si une divergence majeure SDK/DB rend le choix physique inadéquat, STOP et arbitrage, pas de contournement.

### 12.2. Ensembles exclusifs de restitution

- Ensemble 2 — Activité LIVE : exploite les faits typés, états, chronologie et données de mission, contrôle de fraîcheur et pagination ; UX et preuve navigateur propres. Pas de nouvelle collecte concurrente ni modification de l'UI FinOps.
- Ensemble 3 — Consommation et coûts : exploite le ledger, unités, scopes, attribution, états, filtres et rapprochement ; UX dédiée et preuve navigateur propre. Pas de modification de l'activité LIVE. Toute lacune du socle est corrigée chez son propriétaire commun avec régression inter-ensembles.
- Qualification intégrée : cohérence des projections avec les mêmes données, preuve runtime exacte, mesures, sécurité et réception Morris avant N08. Conception globale des contrats commune, construction séquencée ; aucun changement de l'ordre validé.

### 12.3. Blast radius

| Dimension | Impact et limite |
|---|---|
| DB | Migration additive candidate du ledger ; detailJson/holds typés sans nouvelle table ; index à justifier |
| API/DTO | Extension compatible des projections ; droits inchangés ; refonte UI exclue du socle |
| D3/Agents SDK | Observation autour des frontières existantes ; aucune nouvelle invocation ni mutation de politique |
| D4–D9 | Liens et faits propriétaires uniquement, aucune autorité/commande modifiée |
| FinOps | Règles d'addition, nouveaux périmètres, cohérence des coûts et anciennes lignes |
| Sécurité | Contexte propagé, allowlist, isolation, attribution et export ; aucun secret |
| Performance | Écritures, locks, projections, logs et volume ; qualification avant/après obligatoire |
| Environnements | ENV-01 et product versioning requis à la construction, aucune promotion implicite |
| Documentation | Synchroniser as-built des contrats applicables à la livraison ; ne pas réécrire les décisions historiques |

## 13. Plan de preuves du socle

Les tests existants sont des points d'entrée et non des preuves réexécutées. Réutiliser et compléter, sans fixtures artificielles destinées à masquer la réalité. Exemples de suites repérées : unit/ml5-e03-usage-accounting.test.ts, unit/ml5-http-attempt-finops-correlation.test.ts, unit/ml5-provider-emission-frontier.test.ts, unit/cognitive-mission.test.ts, unit/finops-observability-finalization.test.ts, unit/ml5-finops-usage-projection.test.ts, unit/ml3-composer-dictation-session.test.ts, unit/ml2-derived-embedding-index.test.ts, unit/observability.test.ts, unit/project-activity-projection.test.ts ; integration/e2-final-finops-attribution.pg.test.ts, finops-probe-attribution.pg.test.ts, cognitive-path-allocation.pg.test.ts, live-supervision-progress.pg.test.ts, ml5-activity-project-access.pg.test.ts, ml5-finops-live-qualification.pg.test.ts, ml3-composer-dictation-integrated.pg.test.ts.

| Oracle | Preuve attendue |
|---|---|
| Identité | Contexte exact depuis parent, mission, service direct et retry ; aucun rattachement temporel conjectural |
| Décompte parent/enfant | Deux portées distinctes, modèle demandé par acteur, consommation enfant même non récupérée ; test de non double comptage avec agrégat et détail |
| WEB et appels annexes imbriqués | Disjonction attestée ou limites honnêtes, aucun ajout arbitraire ; probes réattribués sans duplication |
| Mesures natives | Champs absents restent inconnus, zéro attesté, modèle appliqué non copié de la demande ; cache/raisonnement non additionnels |
| Échecs et crash | Holds protégés, état inconnu/partiel, aucune réémission, writer idempotent, tentative incertaine visible |
| Reconciliation / concurrence | Écriture atomique, replay stable, pas de deux représentations additives, conflits refusés, pas de transaction réseau |
| Dictée | Mode session/PCM/état, coûts partiels, no durable audio, substitution non additive LIVE |
| D4 et B2 | Faits proposition/admission/application/effet distingués, zéro obligation de proposition cognitive ; qualité réelle non prouvée par fixtures |
| PG/migration | Historique intact, types nouveaux nullable, répartition exacte, requêtes/plan bornés, rollback compatible ou bloqué |
| Isolation et redaction | Interprojets/inter-lanes refusés, références autorisées, aucun secret ni texte brut |
| Contrats de lecture | Même fait consommable LIVE et FinOps avec granularité, provenance, états et limites corrects ; pas de refonte UI à ce stade |
| Performance | Baseline et delta propres à Studio, p50/p95, I/O, locks, nombre/volume d'écritures et d'émissions ; pas de dégradation significative non justifiée |
| Runtime | Candidat DEV exact publié, tests et handoff FULL ; LIVE/REAL uniquement sous autorisation et dans périmètre, preuve de réception distincte |

Il faudra notamment une preuve ciblée de la couverture du SDK **installé** : deux Runners réels ou scénario déterministe substitué distingué, runResults, tentatives et mesures disjointes, streaming/non-streaming si accessibles, appels directs et échec. La lecture statique ne suffit pas à certifier l'inclusion/exclusion des appels d'outil dans le SDK. Si la preuve révèle une divergence structurante, arrêter la correction et présenter l'arbitrage. N08 reste la qualification de pertinence cognitive globale (B1/B2 non levées par la seule observation). No release, NOT ADOPTED.

## 14. Arbitrages et conditions de sortie de conception

Les orientations du dossier global sont validées par Morris. Les choix suivants découlent de leur application physique ; le document constitue une proposition précise, pas une autorisation technique.

| Arbitrage structurant à confirmer | Recommandation ChatGPT | Alternative rejetée / raison |
|---|---|---|
| P1 — Extension physique minimale du ledger | Quatre colonnes nullable (§8.2) + index ciblé si preuve, contexte d'activité typé et enrichissement minimal du hold si nécessaire ; aucune table nouvelle | Logs seuls insuffisants pour historique ; tout JSON libre fragile ; tables universelles redondantes |
| P2 — Unité de comptabilisation | Périmètre stable par run/opération autonome, contribution vs détail explicites, écriture atomique et réconciliation sans double comptage (§4–6) | Agrégat de tout le store partagé ou second ledger enfant : risque d'attribution et de double comptage |
| P3 — Historique et limites | Ne pas recalculer ni réattribuer conjecturalement l'historique ; nouvelles observations enrichies, anciennes limites explicites, conserver garanties ENV-01 et rollback | Backfill non prouvé et promesse d'exhaustivité fournisseur impossibles à défendre |

P1–P3 peuvent être validés ensemble comme **contrat physique candidat retenu**, sans autoriser l'exécution de migration ou construction. Aucun autre choix de doctrine n'est nécessaire à ce stade. Les détails de types, index et implémentation sont des décisions d'ingénierie bornées à ces principes ; divergence matérielle soumise à Morris. La correction d'une attribution démontrée n'autorise pas une refonte cognitive.

Vérifications techniques à fermer dans le préflight intégré du premier ensemble, avant mutation structurante : version SDK verrouillée et scope natif réel ; choix exact du mécanisme de sérialisation/transaction ; besoin de chaque colonne et plan d'index ; compatibilité anciennes lignes et rollback ; inventaire des producteurs actifs et modes ; périmètre effectif des métriques/performance. Ne pas lancer un nouveau cycle générique pour ces vérifications : elles appartiennent au contrat de construction du socle, avec STOP si elles invalident l'architecture retenue. La disponibilité réelle et la qualité des données seront vérifiées avant de figer les contrats UX spécifiques. Les mesures financières et tarifs exacts par service restent à confirmer auprès de sources fournisseurs au moment pertinent ; aucune recherche tarifaire nouvelle dans ce dossier.

P1–P3 sont validés en contenu par Morris le 14/12/2026 (§16). Le GO documentaire de cette mise à jour est borné à la branche dédiée ; aucun GO de construction. Préparer le mandat du socle sous SFIA v2.6 avec sources Git, tests, ENV-01 et preuves ; les contrats UX dédiés sont instruits avant leur construction, selon l'ordre validé. Roadmap main inchangée : N08 NOT RUN, ML5 OPEN, R5 IN PROGRESS, R6 NOT STARTED.

## 15. Références Git

- [Cartographie AS-IS](cartographie-observabilite-existant.md), [Dossier de conception globale](dossier-conception-observabilite-et-finops.md), [handoff d'investigation](https://github.com/mcleland147/sfia-workspace/blob/95b7a6ead69065f11237e8f37fb5009fdb446a42/sfia-review-handoff/latest-chatgpt-review.md).
- [SEF](../../../governance/SEF.md), [Roadmap](../../../governance/roadmap.md), [convention de nommage](../../../governance/product-naming-conventions.md), [OBS-01–08](../../../architecture-technique/contrat-observabilite-transverse.md), [contrat technique allocation/WEB/FinOps](../../../architecture-technique/allocation-cognitive-recherche-web-et-finops.md), [contrat fonctionnel](../../../conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md).
- [Conduite native 04/12](../../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [exclusivité cognitive 05/12](../../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md), [usage RECETTE 06/12](../../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md), [délégation 08/12](../../../governance/decisions/2026-12-08-delegation-cognitive-parallele.md), [lecture progressive 12/12](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md).
- Structures : [schema.ts](../../../web/src/db/schema.ts), [cognitive-work.ts](../../../web/src/domains/conversation/cognitive-work.ts), [activity-projection.ts](../../../web/src/domains/conversation/activity-projection.ts), [observability.ts](../../../web/src/lib/observability.ts).
- Émissions et mesures : [provider-emission-frontier.ts](../../../web/src/domains/conversation/provider-emission-frontier.ts), [provider-usage.ts](../../../web/src/domains/conversation/provider-usage.ts), [provider-response-usage.ts](../../../web/src/domains/conversation/provider-response-usage.ts), [usage-accounting.ts](../../../web/src/domains/conversation/usage-accounting.ts), [nora-adapter.ts](../../../web/src/domains/conversation/nora-adapter.ts), [cognitive-mission.ts](../../../web/src/domains/conversation/cognitive-mission.ts), [cognitive-delegation.ts](../../../web/src/domains/conversation/cognitive-delegation.ts).
- Services : [composer-dictation-session.ts](../../../web/src/domains/conversation/composer-dictation-session.ts), [public-web-search-frontier.ts](../../../web/src/domains/conversation/public-web-search-frontier.ts), [derived-embedding-service.ts](../../../web/src/domains/knowledge/derived-embedding-service.ts), [document-vision-punctual.ts](../../../web/src/domains/documents/document-vision-punctual.ts), [bounded-judgment.ts](../../../web/src/domains/conversation/bounded-judgment.ts).
- Allocation/capitalisation : [run-nora-cognitive-turn.ts](../../../web/src/domains/conversation/run-nora-cognitive-turn.ts), [cognitive-policy.ts](../../../web/src/domains/conversation/cognitive-policy.ts), [conversation/service.ts](../../../web/src/domains/conversation/service.ts).
- Lecture : [usage-read-service.ts](../../../web/src/domains/finops/usage-read-service.ts), [usage-projection.ts](../../../web/src/domains/finops/usage-projection.ts), [finops-reconciliation.ts](../../../web/src/domains/finops/finops-reconciliation.ts).
- [Tests existants](../../../web/tests/) — inventaire statique, non exécutés.

**Conclusion :** réutilisation des propriétaires et du ledger, proposition d'une extension additive ciblée, séparation explicite des contributions et détails, contrats de lecture exploitables. Statut DOCUMENTED / PHYSICAL DESIGN VALIDATED IN CONTENT BY MORRIS (P1–P3) ; preuve dominante SOURCE CODE OBSERVED ; vérification SDK/PG/performance à réaliser. Les propositions détaillées restent bornées aux arbitrages validés ; aucune preuve d'implémentation. Aucune mutation applicative, migration ou qualification LIVE n'a été effectuée dans cette conception.

## 16. Décision Morris — 14/12/2026 : P1, P2, P3 retenus

Source : validation explicite de Morris dans la conversation TRA-01, sur le contrat v0.1 immuable (commit b4e1a02358fec6739045d65897d15d48a73f4743, blob f12c742789549a4763e06e029e824c8020e073e8).

> Je valide les arbitrages P1, P2 et P3 du contrat physique TRA-01. Tu peux consigner cette validation sur la branche dédiée et poursuivre la préparation de la construction du socle, sans encore engager son exécution.

| Arbitrage | Statut | Disposition opposable à la préparation |
|---|---|---|
| P1 — Extension minimale | VALIDATED IN CONTENT BY MORRIS | Quatre colonnes nullable proposées au ledger existant ; index seulement si justifié ; détail d’activité typé et enrichissement minimal du hold si nécessaire. Aucune nouvelle table. Préflight de faisabilité et GO technique/migration distincts. |
| P2 — Périmètres comptables | VALIDATED IN CONTENT BY MORRIS | Portée stable par run/opération autonome, contribution vs détail, ledger unique, écriture atomique et réconciliation sans réémission ni double comptage. Si disjonction non démontrée, couverture partielle/inconnue. |
| P3 — Historique | VALIDATED IN CONTENT BY MORRIS | Compatibilité des anciennes observations, limites historiques explicites, aucune réattribution/revalorisation conjecturale ; rollback vérifié, ENV-01. |

Cette décision lève les arbitrages physiques structurants identifiés au §14, pas les inconnues techniques. Les noms de champs, la transaction, les index, le cutover et les preuves restent à qualifier dans le préflight intégré du premier ensemble, dans les limites du contrat. STOP si une divergence impose une nouvelle table, une autre responsabilité, une refonte cognitive, une mutation historique, une migration différente matériellement ou un risque non couvert. Les mentions « proposé », « candidat » ou « à confirmer » des sections précédentes décrivent la conception détaillée et ses conditions techniques, non un arbitrage P1–P3 encore en attente. Aucun statut IMPLEMENTED, COVERAGE VERIFIED, BEHAVIOR PROVEN ou ADOPTED.

**Autorisation actuelle :** mise à jour documentaire D2 sur feat/next-observability-finops et préparation du mandat. Construction, exécution de migration, publication de code DEV, tests LIVE, PR, merge, promotion et release NOT AUTHORIZED. Aucun appel Cursor. Conception globale retenue ; trois ensembles de construction séquentiels inchangés (socle, LIVE, Consommation et coûts), avec mandats distincts et qualification intégrée avant N08. B1/B2 OPEN. Roadmap main inchangée.

## 17. As-built — consolidation du 14/12/2026

Cette section constate l'implémentation. Elle ne modifie pas P1, P2 ou P3.

- Le scope financier est distinct de la branche ALS. Une recherche WEB isolée utilise `web:<generationId>`. Un spécialiste utilise `msn:<missionId>`. Une génération Nora utilise `gen:<generationId>` lorsqu'elle existe.
- Les tentatives HTTP reçoivent ce scope seulement s'il a été lié avant l'émission. `branchId` reste l'invocation ALS.
- L'écriture d'un scope passe par `pg_advisory_xact_lock`. Une seconde représentation additive du même scope est reclassée en `DETAIL` et porte `HTTP_ATTEMPT_CORRELATION_ONLY`.
- `observedAt` n'est renseigné que lorsqu'un instant d'occurrence est connu. L'heure d'insertion reste `createdAt`.
- Les totaux FinOps ignorent `DETAIL`. Les limites de couverture portées par ces lignes, dont `OVERLAP_UNRESOLVED`, maintiennent un total partiel.
- Aucune nouvelle table et aucune modification de la migration 033.

## 18. As-built — intégrité comptable du 14/12/2026

Cette section constate le correctif C1–C3. Elle ne modifie pas P1, P2 ou P3.

- Un détail partiel ne remplace pas un agrégat fiable du même périmètre. Il est enregistré en `DETAIL` avec `PARTIAL_NOT_REPLACEMENT`.
- Un ensemble de requêtes ne remplace l'agrégat que s'il porte `EXHAUSTIVE_REQUEST_COVERAGE`. Le déclassement a lieu après une insertion réussie.
- Un agrégat fiable arrivé après des mesures partielles devient la contribution. Les mesures partielles deviennent des détails.
- Nora lie `gen:<generationId>` avant ses émissions. Une recherche WEB restaure le périmètre précédent, y compris après erreur.
- Une tentative sans périmètre n'est pas attribuée à un scope nommé par sa seule branche.
- Les totaux de tokens et de coût lisent les limites des observations non additives. Une représentation remplacée (`SUPERSEDED_REPRESENTATION`) ne dégrade pas une couverture fiable. `OVERLAP_UNRESOLVED` la laisse partielle.
