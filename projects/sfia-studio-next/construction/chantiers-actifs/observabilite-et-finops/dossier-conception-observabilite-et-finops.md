# SFIA Studio Next — Dossier de conception fonctionnelle et architecturale de l'observabilité et de FinOps

| Champ | Qualification |
|---|---|
| Macro-lot | TRA-01 — Traçabilité, observabilité et FinOps — R5 / ML5 |
| Version | 0.1 — DOCUMENTED / orientations de conception VALIDATED IN CONTENT BY MORRIS |
| Date | 14/12/2026 — Europe/Paris |
| Baseline applicative | main@e5fe0de5fde9f35de073f3f4116cbdc318b0f26d ; arbre web 4ab502da047d2de160f64f8673f2baa2f43a244e |
| Branche candidate | feat/next-observability-finops ; cartographie publiée à 850d70c94a04f57518e26423e2bc11cfad8305c9 |
| Entrée de conception | [Cartographie AS-IS v0.1](cartographie-observabilite-existant.md), blob a1d8eaf3359e2387956868b501e9b180df75b00d ; réserves de complétude maintenues |
| Autorité | Morris valide les orientations présentées aux §2–14 le 14/12 et autorise explicitement la création et publication de ce dossier sur la branche dédiée (SEF §10, D2) |
| Limites du statut | Architecture logique validée en contenu ; contrat physique, arbitrages de stockage, contrats de lecture détaillés et UX à instruire. Ni VALIDATED SPEC globale, ni IMPLEMENTED, ni BEHAVIOR PROVEN, ni ADOPTED |
| Gate | Conception en cours ; construction NOT AUTHORIZED. Aucun GO migration, refonte cognitive, PR, merge ou promotion |

## 1. Finalité, périmètre et trajectoire

Le Pilote doit comprendre ce que Studio et Nora font réellement, pendant et après un travail ; expliquer les opérations, ressources, limites, résultats et consommations sans dépendre d'une interprétation manuelle de logs dispersés. L'exploitant doit pouvoir diagnostiquer un incident à partir de faits corrélés. TRA-01 fournit un socle permanent exploitable pendant N08 et au-delà, pas un dispositif de qualification éphémère.

Le périmètre couvre les parcours D1–D9 et les capacités transverses recensées dans la cartographie : conversation, qualifications et probes, délégation, consultations et lectures progressives, WEB, dictée/transcription, vision, embeddings, indexation/recherche, opérations GitHub, Cursor SDK, effets D4/D5/D6/D7/D8/D9, AUTH, API, PostgreSQL, stockage, tâches et collecte administrative. La couverture est proportionnée aux frontières significatives et aux risques, non à chaque micro-opération. Les fonctions annexes hors conversation ont droit à une attribution propre.

Entrée : fiabilisation A1–A3 reçue et intégrée (#707, #708). Réserves B1 (capitalisation), B2 (allocation), CT-10/11, MP-16, MODEL_APPLIED_UNVERIFIED, fraîcheur LIVE et limites ENV-01 maintenues. La cartographie est une base recevable, pas une preuve exhaustive de tous les chemins runtime. Les compléments se font au fil de la conception, sans nouvel audit général par défaut.

Sortie : TRA-01 reçu sur le socle, l'activité LIVE et Consommation et coûts, avec preuve intégrée. N08 vient ensuite sur le nouveau projet complexe SFIA Workspace, sans altérer Studio Next ni Procura par les écritures métier de ce projet. R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, N08 NOT RUN, NO RELEASE, NOT ADOPTED. La Roadmap main conserve TRA-01 NOT STARTED au sens de la construction ; conception engagée sur la branche candidate, sans modification de la Roadmap dans cette publication.

## 2. Arbitrage d'architecture logique

**VALIDÉ EN CONTENU PAR MORRIS — socle existant corrélé.**

| Approche | Disposition | Justification |
|---|---|---|
| Nouveau moteur centralisé | Non retenu | Nouveaux propriétaires, persistance, infrastructure et coûts sans nécessité démontrée |
| Extensions de collecte indépendantes pour chaque interface | Non retenu | Duplication, divergences de mesures, attribution et maintenance |
| Instrumentation chez les propriétaires, contrats communs et projections spécialisées | Retenu | Réutilisation, causalité native, responsabilités distinctes et maîtrise du surcoût |

Chaîne logique :

```text
Pilote → Nora / services propriétaires Studio
                 │
       frontières effectives d'exécution
  OpenAI, WEB, GitHub, Cursor, DB, services locaux
                 │
       identités, causalité, temps, provenance
                 │
   ┌─────────┬───────────┬───────────┬────────────┐
   │ faits   │ activité  │ usages    │ logs/traces│
   │ métier  │ fonctionn.│ FinOps    │ techniques │
   └─────────┴───────────┴───────────┴────────────┘
                 │
     projections de lecture spécialisées
    LIVE          FinOps         diagnostic
```

Le contrat de corrélation peut être porté par les types et contextes existants ; le diagramme ne prescrit ni nouveau service de collecte, ni bus, ni base. Pas de Kafka, Redis, worker ou nouvelle infrastructure OTel par défaut. Réutiliser l'instrumentation native et les garanties existantes. L'architecture cognitive validée reste inchangée.

| Nature du fait | Source responsable | Règle |
|---|---|---|
| État/effet métier, décision, preuve | Service propriétaire et persistance existante | La télémétrie n'accorde aucun droit ni verdict |
| Activité conversationnelle | nora_activity_events, projection et événements D3 | Opération annoncée ≠ observée ; état et résultat distincts |
| Usage/coût attribué | provider_usage_observations et domaine FinOps | Un seul ledger, un seul comptage par consommation |
| Rapprochement externe | provider_admin_usage_snapshots, collecteur/rapprochement | Source comparative, non incrément financier |
| Diagnostic technique | SFIA_OBS, tracing natif Agents SDK, logs/services natifs | Auxiliaire, borné, non source d'autorité |
| Continuité | cognitive_works, cognitive_work_checkpoints, commandes | État durable et historique de révisions existants |

Ne pas transformer nora_activity_events, lié à un tour et une conversation, en journal universel. Une opération peut être représentée par des faits complémentaires de nature différente ; pas de duplication systématique d'un même contenu dans chaque stockage. Conserver les protections d'autorité, les frontières d'idempotence, l'exclusivité cognitive de Nora et le rôle du Pilote.

## 3. Contrat logique de corrélation

**VALIDÉ EN CONTENU PAR MORRIS — identités propriétaires, propagation ciblée.** Appliquer OBS-02/03 et le contrat transverse existant.

| Identité | Portée / propriétaire | Relation attendue |
|---|---|---|
| Lane, SHA source, BUILD_ID | Runtime | Identité effectivement servie ; HEAD branche ≠ runtime |
| Pilote | D1 | Propriété, isolation et droit de lecture |
| Préparation / Projet | D2 | Attribution légitime ; parfois absence de projet |
| Conversation, message, tour, commande | D3 ou domaine propriétaire | Interaction et causalité ; pas synonymes d'un travail |
| Travail, révision, checkpoint | Conducteur D3 | Continuité sur plusieurs tours |
| Invocation, génération, segment historique | Runner / conducteur | Exécution, non équivalence entre segment, requête et invocation |
| Mission, rôle parent/enfant, parent invocation | Délégation D3 | Causalité effective, pas inférée par proximité temporelle |
| operation_id, parent_operation_id | Frontière Studio | Opération logique ; reprendre identité existante |
| attempt_id | Frontière fournisseur ou D7 | Tentatives réelles distinctes, retries conservés, espaces d'identité distincts |
| trace/span, provider request/response | Instrumentation / fournisseur | Natifs si disponibles ; jamais inventés |
| Ressource/version/empreinte | Propriétaire de lecture | Source demandée, ouverte, lue et sauvegardée distinctes |
| Décision, mandat, contrat/version, tentative D7, bilan | D6/D7/D8/D9 | Lien vers l'effet propriétaire, pas une reconstruction d'autorité |

Trois parcours à supporter sans imposer une hiérarchie universelle :

- Travail cognitif : projet/préparation → travail → tour → invocation Nora / mission spécialisée → tentatives et outils ; reprise sur un autre tour du même travail.
- Service autonome : Pilote/projet/préparation → session de dictée, indexation ou autre opération autonome → usage. Aucun rattachement artificiel à un travail Nora ; un usage non attribué n'est ni gratuit ni nécessairement anomalie.
- Réalisation : décision et mandat exact → contrat/version → tentative Cursor → observations, restitutions, preuves et bilan. Pas d'assimilation d'une tentative D7 à une requête HTTP du fournisseur.

Contexte serveur validé à la frontière ; relations explicites propagées dans les sous-appels, callbacks, retries et branches concurrentes. Si la relation est absente, restituer l'inconnue. Une corrélation perdue ne peut être reconstruite par simple rapprochement temporel.

Enveloppe logique minimale, à adapter aux producteurs (pas de nouvelle table prescrite) : type/version de fait ; propriétaire et acteur réel (Nora, spécialiste, Studio, service) ; références d'identité et de causalité applicables ; horodatage réel UTC ; début/fin/durée si attestés ; état/résultat/erreur classée ; ressource ou service ; mesure/unité ; provenance ; couverture/limites. Ne pas inventer une référence, un temps ou une valeur. Une durée estimée ou calculée doit être distinguée d'une mesure directe. L'ordre des événements d'un tour n'est pas une chronologie globale de tous les services.

Point d'appui technique : provider-emission-frontier.ts L141–183, L1256–1418 et L2583–2674 possède déjà les tentatives et les contextes d'invocation ; leurs projections perdent notamment la mission et le rôle de branche. Capter la causalité au moment de l'exécution, avant fusion parent/enfant. Le format physique exact, le cycle de vie des identités et les index restent à instruire (§8, §15).

## 4. Instrumentation et granularité

**VALIDÉ EN CONTENU PAR MORRIS — trois niveaux complémentaires.**

| Niveau | Contenu | Stockage / garantie |
|---|---|---|
| 1 — Faits durables | Effets, décisions, usages, informations nécessaires à continuité/réconciliation | Propriétaire existant ; garanties transactionnelles ou de protection préservées |
| 2 — Activité fonctionnelle | Progression, opérations significatives, missions, résultats utiles | Activité D3 ou observations fonctionnelles propriétaires ; fraîcheur et couverture explicites |
| 3 — Diagnostic technique | Tentatives, erreurs, retries, latence, transport et incidents | Logs/traces natifs, bornés et filtrés |

Catalogue minimal de faits à qualifier :

| Famille | Faits significatifs |
|---|---|
| Interaction et travail | Entrée, ouverture, reprise, interruption, résultat, état courant |
| Cognition et ressources | Invocation réelle, admission, émission, usage, limites, reprise |
| Allocation | Proposition, admission/refus/maintien, disposition et application |
| Délégation | Demande, admission, démarrage, résultat disponible, récupération, échec/annulation |
| Lectures | Référence/version, accès, lecture effective, volume, continuation, limites |
| Effets métier D2–D9 | Intention attestée, admission, exécution, effet confirmé ou inconnu |
| Services externes | Appel, résultat, durée, retries, erreurs et mesures natives |
| Dictée | Session, modèle, audio mesurable, résultat partiel/final, interruption |
| Réalisation | Dispatch, activité, arrêt constaté, restitution et réconciliation |
| Technique | AUTH/HTTP/DB, disponibilité, refus, erreurs, contention et collecte |

Ne pas persister chaque fragment audio, token streamé ou micro-instruction. Événements significatifs et agrégats adaptés à l'usage, erreurs critiques conservées. Pas de capture systématique multiple pour les mêmes fins. Pas d'appel cognitif supplémentaire pour fabriquer de l'activité. Préserver les événements natifs et les lectures progressives validées (64k caractères par fenêtre, aucune augmentation du budget global). Rétention et collecte bornées.

## 5. Observabilité cognitive — B2 et B1

### 5.1. Allocation B2

**VALIDÉ EN CONTENU PAR MORRIS — six faits distincts, politique inchangée.**

| Fait | Source / condition |
|---|---|
| Proposition | Qualification Nora effectivement émise, modèle/effort si présents |
| Admission | Décision de la politique Studio et raisons attestées |
| Disposition | Admise, refusée, ressource maintenue, proposition non consommée ou inconnue |
| Invocation | Nouvelle frontière effective utilisant une ressource admise |
| Émission | Modèle/effort réellement demandés à la frontière fournisseur |
| Réponse et usage | Modèle/effort appliqués si attestés, mesures et couverture |

Réutiliser cognitive-policy.ts (RESOURCE_CONTINUITY_*), run-nora-cognitive-turn.ts L1943–1982 (allocationTrace aujourd'hui dans le contexte), les qualifications et checkpoints (cognitive-work.ts L435–516). Exploiter les révisions existantes avant d'ajouter un événement durable. L'état courant peut légitimement ne plus contenir une proposition ; absence finale ≠ absence historique. Une proposition n'impose pas de nouvelle invocation : pas de relance artificielle, pas de changement de modèle au milieu du Runner, pas de retour à la segmentation forcée. Si une proposition n'a pas été consommée, distinguer la non-admission et l'absence de frontière future seulement si attestées.

Le constat historique (661 requêtes Luna demandées du 11 au 13/12, Terra demandé le 9/12, activité Morris réduite 9–10/12 puis reprise) justifie la visibilité, mais ne prouve ni le modèle appliqué, ni une régression de la politique, ni une cause unique. Les défauts d'attribution parent/enfant restent une hypothèse causale à vérifier. B2 OPEN / COGNITIVE BEHAVIOR NOT PROVEN. Aucune modification du conducteur, du catalogue, des budgets ou de la politique par anticipation.

### 5.2. Capitalisation B1

**VALIDÉ EN CONTENU PAR MORRIS — exploiter les vérités D4 et les qualifications existantes.**

Chaîne : lecteur disponible/consultation effectivement observée → proposition D4 attestée → admission propriétaire → effet durable → projection Journal. Distinguer proposition non attestée, refus, résultat inconnu et effet confirmé. Les mécanismes knowledgeEffects, capitalisationAttempted, qualification durable, récupération/reconciliation et événements de sujets constituent la base (conversation/service.ts, semantic-qualification.ts, domaine knowledge). Ne pas créer un journal de capitalisation concurrent, ni déclencher une écriture D4 pour obtenir une trace.

Les acquis encore écrits le 13/12 excluent une panne générale d'écriture, pas une insuffisance de mise à jour des sujets/synthèses. Aucune observation n'autorise à déduire ce que Nora aurait dû penser ou proposer. B1 OPEN / COGNITIVE BEHAVIOR NOT PROVEN. TRA-01 rend la chaîne observable ; N08 qualifie la pertinence cognitive, avec correction bornée préalable si un défaut bloquant est démontré.

## 6. Multi-agent

**VALIDÉ EN CONTENU PAR MORRIS — observer les missions sans pérenniser leur moteur d'exécution.**

Conserver la décision du 08/12 : deux Runners natifs indépendants, Nora et un spécialiste actif au maximum, missions successives possibles, enfant en lecture seule, protections partagées et consolidation par Nora seule. Registre de missions volatile ; aucune reprise autonome enfant, aucun nouveau travail cognitif métier créé pour chaque mission par principe. La perte d'un résultat intermédiaire non consolidé au crash reste acceptée sous protection des usages et acquis durables.

Cycle observable : demande → admission ou refus → Runner effectivement démarré → résultat disponible / échec / interruption → récupération attestée par Nora ou résultat non récupéré. Une demande d'annulation n'est pas un arrêt confirmé ; un résultat disponible n'est pas une consolidation effective. Un crash peut laisser une issue inconnue. Ce cycle n'est pas une nouvelle machine d'états.

cognitive-mission.ts L76–207 crée missionId et lance un Runner enfant via runWithCognitiveBranchAsync ; le callback reçoit actuellement le signal. Propager l'identité de mission et le rôle/invocation au moment du lancement et aux frontières des tentatives. provider-emission-frontier.ts L2583–2674 préserve les tentatives en fusionnant les contextes ; conserver les identités avant fusion. Les modalités précises de persistance de la trace restent à choisir sans transformer le registre volatile en moteur durable.

Chronologie : temps écoulé réel, durée de chaque opération, durée cumulée et chevauchement attesté sont différents. Un Runner enfant actif pendant le parent n'implique pas que leurs durées s'additionnent au temps d'attente. Démontrer les intervalles disponibles, leur base de temps et leur provenance ; pas de parallélisme inféré uniquement à partir de l'ordre des événements. Distinguer le chemin historique séquentiel et le chemin parallèle réellement accessible.

## 7. Comptabilisation et qualité des mesures

**VALIDÉ EN CONTENU PAR MORRIS — un seul ledger, mesures natives prioritaires et absence de double comptage.**

Conserver provider_usage_observations comme registre unique des usages attribués. Ne pas additionner une mesure de réponse avec l'agrégat de son Runner ou les compteurs opérationnels du travail. Les snapshots fournisseur sont une comparaison de périmètre/période, pas des écritures de consommation supplémentaires.

Ordre de préférence : mesure native détaillée et attribuée de façon certaine ; agrégat Runner couvrant les mêmes émissions si le détail est insuffisant ; mesure partielle conservant les valeurs connues ; inconnue explicite. Une seule représentation comptable par ensemble d'émissions couvert. Détail et agrégat peuvent coexister comme informations non additives si leur relation est établie. Ne pas soustraire ni additionner des ensembles de couverture incertaine ; isoler leur part non attribuable. Réconciliation idempotente et sans réémission fournisseur.

Exemple : Nora 300 000 tokens + spécialiste 200 000 tokens = travail 500 000 tokens. Un agrégat de 500 000 couvrant ces deux usages ne s'ajoute pas à eux. Cache et raisonnement mesurable sont des sous-ensembles des métriques natives, non des tokens supplémentaires. Les compteurs de réservation ne sont pas des consommations réelles.

Conserver les protections actuelles HTTP_ATTEMPT_CORRELATION_ONLY (non facturable), GENERATION_DURATION_ONLY (durée seule), clés d'idempotence et rapprochement stable. Ne pas confondre requêtes, tentatives, générations, segments et observations. Les retries avec émission effective et les contacts incertains doivent rester distincts des refus sans émission.

**Point technique à résoudre avant construction :** usage-accounting.ts L958–1069 collecte les tentatives partagées puis écrit depuis le résultat Runner parent ; les lignes compagnons HTTP sont non facturables et héritent de métadonnées communes. cognitive-mission.ts restitue finalOutput du Runner enfant. Cela ne démontre ni l'inclusion exhaustive de l'usage enfant ni son attribution correcte. Vérifier les frontières de règlement durable, les runResults, les mesures natives et les consommateurs avant d'ajouter une écriture enfant. Risque de sous-comptage ou de double comptage ; ne pas corriger à l'aveugle. Voir §15.

### 7.1. Unités natives et services

| Service | Mesures | Limites et destination |
|---|---|---|
| Nora / qualifications / probes / jugements bornés | Entrée, sortie, cache, raisonnement attesté, requêtes, durée | Ventiler les opérations ; ne pas recompter probes réattribués |
| Spécialiste | Mesures propres attestées, invocation, mission, durée | Total parent sans duplication ; ventilation incertaine explicitée |
| Dictée Realtime | Durée audio calculée à partir du PCM ou usage natif disponible, session | Durée de connexion ≠ audio traité ≠ unité facturée ; coût partiel ; ne pas conserver l'audio |
| Embeddings | Tokens d'indexation/recherche | Distinction query/upsert/rebuild et réutilisation |
| Vision | Usage natif de réponse, éventuellement volumes | Pas de modèle appliqué déduit de la demande |
| WEB | Nombre de recherches facturables attestées, tokens | Sources découvertes/ouvertes/lues distinctes ; frais de recherche non couverts si inconnus |
| GitHub | Requêtes, résultats, durée, quota | Diagnostic ; coût direct non établi |
| Cursor | Tentative, durée, états et résultats SDK exposés | Modèle, tokens, outils internes et coûts non exposés restent inconnus |
| Lecture interne et documents | Volume, nombre de consultations, état | Ne pas convertir arbitrairement en dollars |
| Infrastructure/collecteurs | Mesures techniques, périodes | Coûts indirects non attribués sans preuve |

Modèle/effort demandé, admis et appliqué sont distincts. Appliqué uniquement si attesté, sinon UNVERIFIED. Corriger la sémantique des producteurs qui recopient la demande comme valeur appliquée (vision, embeddings identifiés dans la cartographie). Le tarif demandé peut fonder une estimation partielle, pas une affirmation de facturation. Qualifier les tarifs du catalogue, versions et frais spécifiques au moment de la conception financière ; le tarif dictée 0,017 USD/min inscrit dans le code est historique, non vérifié auprès du fournisseur. Aucun tarif nouveau validé ici.

### 7.2. Couverture et rapprochement

Distinguer couverture des émissions effectivement recensées, disponibilité des mesures natives, attribution, complétude financière et fraîcheur du fournisseur. 100 % d'un sous-ensemble ne signifie pas exhaustivité fournisseur. Conserver zéro observé distinct d'inconnu, non applicable, vide ou partiel ; ne pas afficher coût nul pour coût inconnu. Indiquer l'unité, le périmètre, la période et la provenance. Les comparaisons financières requièrent mêmes périmètre, période, devise, provenance et couverture compatibles ; réutiliser finops-reconciliation.ts. Aucun crédit, recharge, alerte de budget financier, plafond en dollars ou gestion du compte OpenAI à construire. Les protections et budgets techniques restent séparés et inchangés.

## 8. Données et persistance

**VALIDÉ EN CONTENU PAR MORRIS — conserver les stockages et n'étendre le schéma que si nécessaire.** Le choix physique reste ouvert et doit être arbitré avant construction.

| Option | Disposition |
|---|---|
| Logs seuls | Insuffisant pour des faits historiques durables nécessaires à LIVE/FinOps ; pertinent pour diagnostic éphémère |
| Tout ajouter en JSON | Non retenu comme règle générale ; métadonnées bornées existantes utiles si lecture/indexation maîtrisées |
| Extensions ciblées des persistances propriétaires | Préférence si besoin établi, compatibilité et coût démontrés |
| Nouveau registre universel | Non justifié, pas de nouveau ledger ni source d'autorité |

schema.ts L1104–1288 : nora_activity_events identifie tour/génération et détail JSON ; cognitive_works et checkpoints portent les révisions ; provider_usage_observations possède scope/projet/préparation/tour/travail/segment/génération/tentative, mesures, statut, coût, limites et clé idempotente. Il manque notamment des champs propres à l'invocation enfant ou à la mission dans ce dernier. Les colonnes manquantes ne démontrent pas à elles seules la nécessité d'une migration.

| Besoin candidat | Destination à instruire |
|---|---|
| Identité d'invocation, rôle, mission, lien causal parent | Observations existantes enrichies, relations explicites |
| Horodatages de début/fin, durée | Frontière et projection, selon disponibilité et nécessité historique |
| Mesures non-token | Extension structurée du ledger si nécessaire, unités distinctes |
| Provenance d'attestation / limites | Métadonnées de qualité existantes ou complément minimal |
| Historique d'allocation | Checkpoints/qualifications et faits d'admission non récupérables à compléter |
| Effets D4 | Références de qualification/effets propriétaires, pas une copie |

Compatibilité historique : anciens enregistrements lisibles, valeurs manquantes explicites, aucun backfill conjectural de missions, modèles ou coûts, aucun réétiquetage financier silencieux. Si une migration est nécessaire : proposition d'ajouts minimaux compatibles, index justifiés par les lectures, stratégie de déploiement/retour, conservation des données, tests PG et ENV-01 ; GO Morris spécifique avant exécution. Aucun DDL ni migration validés dans cette version.

## 9. Logs et diagnostic

Réutiliser SFIA_OBS / tracing natif, événements JSON versionnés, contexte lane/SHA/BUILD_ID, redaction et requêtes par operation_id. Rétention fichier de 14 jours maintenue par défaut (ne pas l'étendre aux données métier). Examiner coût des sorties stdout/fichier et écriture synchrone appendFileSync, sans changement avant mesure. Préserver sécurité des exporteurs et classification des erreurs.

Le socle doit permettre un diagnostic reproductible et borné : dernière opération attestée d'un travail bloqué ; suspension/interruption/limite ; chaîne de ressources et modèle non utilisé ; mission échouée ; lecture partielle avec référence/version/volume ; proposition D4 et effet ; consommation incohérente ; dernier état propriétaire Cursor. Utiliser les capacités de requête et de diagnostic existantes, compléter seulement les faits/requêtes utiles. Pas de console administrateur supplémentaire sans besoin distinct.

## 10. Performance, sobriété, résilience

**VALIDÉ EN CONTENU PAR MORRIS — observer sans ralentissement disproportionné, comparaison avant/après, aucune génération IA uniquement pour observer.**

- Une frontière produit ses observations utiles ; projections exploitent les faits existants.
- Éviter les écritures synchrones et les recalculs non nécessaires ; mesurer d'abord. Préserver les écritures de sécurité, autorité, réservation/règlement, effets et réconciliation. Ne pas les rendre facultatives.
- Les observations auxiliaires peuvent être regroupées ou différées si l'utilité, la couverture et les limites sont préservées. Une perte de télémétrie est signalée comme diagnostic incomplet, pas succès métier ; ne pas bloquer inutilement une opération indépendante.
- Pistes statiques à qualifier : appendActivityEvent verrouille le tour puis récupère toutes les séquences ordonnées pour la dernière (activity-projection.ts L92–145) ; limiter la lecture si utile tout en conservant fencing et unicité. emitObs écrit synchroniquement ; usage-accounting contient des chemins attendus et d'autres non attendus ; vérifier la concurrence et les pertes. Aucun de ces points n'est un ralentissement mesuré à ce stade.

Plan de mesure : référence avant delta et comparaison après sur scénarios représentatifs et conditions comparables (même lane, corpus, profil, concurrence). Isoler surcoût propre à Studio de la variabilité fournisseur ; mesurer démarrage tour, durée ajoutée par observation, p50/p95 routes pertinentes, écritures/volume par travail, contention parent/enfant, I/O logs et taille/rétention, fréquence de lecture UI, coût de projection et absence de nouvelles générations. Consigner protocole, effectifs, limites et écarts ; seuils à convenir à partir de la baseline, pas de pourcentage arbitraire. Pas de benchmark fictif ni test LIVE sans mandat.

## 11. Contrats communs de lecture et exploitation

**VALIDÉ EN CONTENU PAR MORRIS — définir ce qui est exploitable avant de redessiner les interfaces.** Les deux surfaces partagent les mêmes faits et limites, avec DTO/projections adaptés ; pas de collecteur UI concurrent. Le socle doit rendre disponible les informations nécessaires avant les deux cycles UX.

| Information | Activité LIVE | Consommation et coûts | Diagnostic |
|---|---|---|---|
| Travail et objectif réel | Oui | Oui | Oui |
| État courant | Oui | Oui | Oui |
| Chronologie, opérations, résultats | Oui | Oui | Oui |
| Mission spécialisée et chevauchement | Oui | Oui | Oui |
| Modèle/effort demandé | Oui | Oui | Oui |
| Modèle appliqué attesté | Si utile | Oui | Oui |
| Proposition/admission/disposition | Selon détail utile | Oui | Oui |
| Durées | Oui | Oui | Oui |
| Mesures de consommation | Synthèse éventuelle | Oui | Oui |
| Tarifs / estimation / qualité | Non nécessaire | Oui | Oui |
| Rapprochement fournisseur | Non | Oui | Oui |
| Erreurs techniques détaillées | Non | Limites utiles | Oui |
| Identifiants bruts | Non | Non par défaut | Oui, sous droits |

Les contrats de lecture détaillés doivent préciser pour chaque information : producteur et stockage exacts, identité, jointure explicite, qualité et provenance, granularité, périmètre autorisé, fraîcheur, pagination et coût de projection, absence/inconnue historique. Ne pas annoncer une donnée exploitée si elle n'est pas effectivement disponible. Éviter l'exposition de données brutes dans les DTO utilisateur ; respecter les droits existants sur les objets référencés. Pas d'accès interprojets ou inter-lanes.

### 11.1. Activité LIVE — résultat fonctionnel

Le Pilote comprend ce que Nora fait réellement pendant l'attente, dans son espace de travail. Objectif/état, opérations principales, détails de missions et limites. Actualisation fidèle, chronologie et concurrence observées, résultat d'opération distinct de résultat du travail. Aucun faux pourcentage, étape future inventée, progression simulée ou description générée par IA uniquement pour observer. Un travail ouvert/suspendu n'est pas une génération active ; distinguer état du travail et activité réelle. La dictée autonome n'est pas une activité Nora. La réalisation Cursor reste visible selon ses surfaces et faits propriétaires ; ne pas inventer son activité interne. Contrat visuel spécifique avant mandat de construction LIVE.

### 11.2. Consommation et coûts — résultat fonctionnel

Vision globale par période/projet/service/ressource, unités pertinentes et qualité, détail du travail et de ses opérations/branches/missions, chronologie, consommations autonomes (dictée, indexation), estimations et rapprochement financier. Ne pas représenter un segment mixte par le modèle d'une seule de ses observations (usage-read-service.ts L855–947). Ne pas fusionner OPEN/RUNNING/SUSPENDED en « En cours » (usage-projection.ts L766 et suivantes). Pas de fabrication de coût ou de modèle appliqué ; mesures et limites visibles. Pas de nouveau ledger ni collecte propre à cette UI. Contrat visuel et services de lecture spécifiques avant mandat FinOps.

### 11.3. Sécurité

Pas de prompts bruts, audio, secrets, cookies, credentials, contenus documentaires intégraux ni raisonnement privé dans l'observabilité. Références bornées, catégories d'erreur, états et mesures suffisent. Les tokens de raisonnement sont une métrique agrégée lorsqu'attestée, pas le contenu du raisonnement. Allowlist et redaction pour logs **et** détails d'activité ; vérifier les JSON et les chemins d'erreur. Accès authentifiés et propriétaires, lane, droits sur références, rétention et export maîtrisés. Une trace ne constitue jamais une HumanDecision ou preuve de persistance métier.

## 12. Construction séquencée — même macro-lot

**VALIDÉ PAR MORRIS le 14/12 — conception globale, construction en trois ensembles distincts.** Les contrats communs doivent être suffisamment stabilisés avant le premier mandat. Chaque ensemble intègre code, tests, documentation as-built et preuves, sans micro-cycles artificiels ; revue et gate Morris entre ensembles. Les besoins UX sont anticipés dès le socle, le détail visuel est instruit avant chacun des deux mandats exclusifs.

| Ensemble | IN | OUT | Sortie |
|---|---|---|---|
| 1 — Socle de traçabilité, observabilité et logs | Corrélation, producteurs, faits, logs/diagnostic, attribution multi-agent, allocation, D4 observable, ledger et mesures annexes, performance, contrats de lecture communs | Refonte visuelle LIVE/FinOps, nouveau conducteur/ledger, console admin, politique cognitive, gestion financière, infrastructure sans preuve | Faits fiables, consultables, corrélés, sans double comptage, interfaces futures alimentables ; tests techniques et diagnostic |
| 2 — Activité LIVE de Nora | Projections et UX LIVE, fraîcheur, regroupement, chronologie, parallélisme, états et résultats ; contrat visuel | Refonte Consommation et coûts, nouveau collecteur | Résultat utilisateur LIVE, preuve navigateur et qualification de comportement applicable |
| 3 — Consommation et coûts | Projections financières, global/détail, services autonomes, ventilation, états, filtres, qualité et rapprochement ; contrat visuel | Refonte LIVE, nouveau ledger ou collecte concurrente | Résultat utilisateur FinOps, preuve navigateur et exactitude des mesures |

Le socle n'implémente pas par anticipation les deux refontes UI. Un écart découvert en restitution est corrigé chez le propriétaire commun avec régression inter-ensembles, pas par un contournement local. Le détail des fichiers et mandats sera déterminé après qualification. N08 uniquement après réception intégrée TRA-01.

## 13. Contrat d'acceptation transverse (scénarios)

Les scénarios ci-dessous sont retenus comme couverture cible ; les oracles techniques détaillés et jeux d'essai restent à définir, sans imposer de comportement cognitif artificiel.

| Scénario | Socle / diagnostic attendu | LIVE | FinOps |
|---|---|---|---|
| Conversation simple | Identité, émission et résultat, usage/provenance | État fidèle | Attribution unique |
| Investigation documentaire complexe | Version, volume, lecture, limites, opération réelle | Progression observée | Usages associés |
| Allocation admise et effectivement consommée | Proposition → admission → invocation → émission | Détail utile | Ressource demandée/appliquée attestée |
| Allocation refusée ou non consommée | Raison et frontière attestées, pas de relance artificielle | État honnête | Aucun usage inventé |
| Mission parallèle réussie | Identités et intervalles distincts, contributions et somme unique | Chevauchement réel | Ventilation correcte |
| Mission interrompue / résultat non récupéré | Issue connue/inconnue, usages préservés | Pas de succès fictif | Coûts connus/partiels |
| Consultation GitHub | Référence/version, appels, accès et limites | Lecture effective | Mesures disponibles |
| WEB | Recherches vs lectures, usage/frais partiels | Opérations observées | Couverture honnête |
| Dictée autonome | Session, audio mesurable, résultat et attribution | Hors Nora | Service/mesure propre |
| Embeddings / vision | Mesures, erreurs et attestation des modèles | Selon parcours | Usages non dupliqués |
| Capitalisation D4 | Proposition, admission, effet propriétaire | Restitution fidèle | Usage associé si applicable |
| Réalisation Cursor | Mandat/version, tentative, états et restitutions | Activité accessible | Mesures accessibles seulement |
| Erreur / retry / crash | Émissions certaines/incertaines, idempotence, reprise | État et limites | Pas de perte silencieuse ni double comptage |
| Rapprochement | Périodes, périmètres, devises et couvertures | N/A | Comparabilité explicite |
| Isolation et droits | Refus interprojets/inter-lanes, redaction | Aucun accès indu | Aucun accès indu |
| Performance | Avant/après, contention, I/O, volume | Fraîcheur et coût | Lectures bornées |

Tests déterministes et intégrateurs/PG prouvent les chaînes de données ; navigateur prouve la restitution ; essais LIVE/REAL sous mandat distinct prouvent uniquement les comportements effectivement exercés. Source code observé ≠ couverture vérifiée ≠ comportement prouvé. Les cas synthétiques ne démontrent pas la qualité cognitive. Réception Morris et preuves de runtime exact avant intégration/promotion ; source DEV et handoff publiés selon SFIA v2.6. Réserves et inconnues documentées avec condition de sortie.

## 14. Registre des arbitrages et invariants

| Arbitrage | Disposition validée en contenu le 14/12 |
|---|---|
| Corrélation | Identités existantes, compléments de propagation |
| Persistance | Stockages existants ; extensions ciblées si besoin démontré ; choix physique ouvert |
| Multi-agent | Observer les missions sans transformer leur registre volatile en moteur durable |
| Comptabilisation | Ledger unique, mesure native propriétaire, absence de double comptage |
| Performance | Instrumentation proportionnée, comparaison avant/après, aucune génération IA seulement pour observer |
| Exploitation | Contrat commun, projections distinctes, séparation UX/diagnostic |

Invariants : OBS-01–08, DATA-01, ENV-01, autorité Pilote, exclusivité cognitive Nora, décisions 04/05/08/12 décembre, limites existantes de ressources et lecture, protection des consommations certaines/incertaines, aucun second conducteur ni ledger, aucune migration ou infrastructure par défaut. Les exemples et noms candidats ne constituent pas une décision de classes ou tables. Ce dossier complète les contrats existants sans les réécrire normativement. Construction, publication de code, tests LIVE, promotion et adoption restent sous gates distincts.

## 15. Suite de conception — points à instruire (CANDIDATE)

La validation de la direction logique permet de concentrer la suite sur les décisions qui conditionnent réellement la construction du socle. Aucun nouveau cycle général d'investigation requis par défaut.

| Sujet | Travail de conception ciblé | Résultat exigé avant mandat socle |
|---|---|---|
| Attribution parent/enfant et comptabilisation | Suivre la branche du Runner enfant, native usage, durable emission, règlement, retour finalOutput et writer parent ; distinguer chemins streaming/non-streaming et échec | Contrat d'attribution exact, couverture disjointe ou explicitement incertaine, correction proposée sans double comptage |
| Modèle physique | Inventorier champs et jointures exploitables, durée de vie, rétention et données manquantes ; comparer enrichissement borné vs colonnes/index minimaux | Mapping champ/producteur/stockage/lecteur, option argumentée et décision Morris si migration |
| Contrats de lecture communs | Détailler disponibilité et provenance par donnée des deux surfaces, granularité, droits, limites historiques et actualisation | Matrice exploitable : EXISTING / EXTEND / UNKNOWN / N/A, DTO candidats et dépendances UX |
| Couverture des opérations | Consolider les familles sous-décrites dans le handoff au fil des choix ; vérifier tous les producteurs concernés | Catalogue borné d'événements et mesures avec propriétaire, règles d'erreur et preuve |
| Performance et résilience | Qualifier les écritures obligatoires/auxiliaires et préparer protocole de référence | Oracle de performance, tests concurrence/crash et limites, sans nouvelle infrastructure |
| FinOps tarifs/attestations | Vérifier les contrats et sources de prix au moment pertinent ; modèles demandés/appliqués, unités, comparabilité | Règles d'estimation et limites explicites, pas de tarif inventé |

Points ouverts à rendre explicites : besoin exact de persistance historique mission/allocation, couverture des émissions enfant et de leur mesure, format des unités non-token, fraîcheur des faits LIVE et qualité des mesures par service. Les inconnues non bloquantes sont documentées ; les blocages structurants sont arbitrés avant code. Pas de GO de construction dans cette publication.

## 16. Références et statut de preuve

Référence immuable : main@e5fe0de5fde9f35de073f3f4116cbdc318b0f26d ; contenu identique de l'arbre web sur la branche candidate. Les liens relatifs ci-dessous se résolvent depuis le dossier de chantier.

- [SEF v0.2](../../../governance/SEF.md), [Roadmap](../../../governance/roadmap.md), [Convention de nommage](../../../governance/product-naming-conventions.md).
- [Décision conduite native 04/12](../../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [exclusivité cognitive 05/12](../../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md), [délégation 08/12](../../../governance/decisions/2026-12-08-delegation-cognitive-parallele.md), [restitutions/lecture 12/12](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md).
- [OBS-01–08](../../../architecture-technique/contrat-observabilite-transverse.md), [contrat fonctionnel allocation/WEB/FinOps](../../../conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md), [contrat technique](../../../architecture-technique/allocation-cognitive-recherche-web-et-finops.md), [vision fondatrice README](../../../cadrage/vision-cible/README.md).
- [Cartographie AS-IS](cartographie-observabilite-existant.md) et [Review Handoff d'investigation](https://github.com/mcleland147/sfia-workspace/blob/95b7a6ead69065f11237e8f37fb5009fdb446a42/sfia-review-handoff/latest-chatgpt-review.md), 659 lignes, blob 8ec744fd2b32431f5c33f1e7919f993bedf0eeb2.
- Code : [schema.ts](../../../web/src/db/schema.ts), [provider-emission-frontier.ts](../../../web/src/domains/conversation/provider-emission-frontier.ts), [cognitive-mission.ts](../../../web/src/domains/conversation/cognitive-mission.ts), [usage-accounting.ts](../../../web/src/domains/conversation/usage-accounting.ts), [provider-usage.ts](../../../web/src/domains/conversation/provider-usage.ts), [cognitive-work.ts](../../../web/src/domains/conversation/cognitive-work.ts), [run-nora-cognitive-turn.ts](../../../web/src/domains/conversation/run-nora-cognitive-turn.ts), [cognitive-policy.ts](../../../web/src/domains/conversation/cognitive-policy.ts), [conversation/service.ts](../../../web/src/domains/conversation/service.ts), [activity-projection.ts](../../../web/src/domains/conversation/activity-projection.ts), [observability.ts](../../../web/src/lib/observability.ts), [usage-read-service.ts](../../../web/src/domains/finops/usage-read-service.ts), [usage-projection.ts](../../../web/src/domains/finops/usage-projection.ts), [finops-reconciliation.ts](../../../web/src/domains/finops/finops-reconciliation.ts).

Pre-check : refs et sources Git vérifiées ; sources techniques principales examinées. Trois PNG fondateurs non réinspectés visuellement, README consulté. Git local, données, mesures et configuration effective NON OBSERVÉS directement ; aucun build, test, appel fournisseur ou nouvelle preuve LIVE. Réserves de couverture AS-IS explicites ; aucun changement applicatif. Statut de ce dossier : orientations validées en contenu, conception détaillée à poursuivre, aucun GO construction.

## 17. Checkpoint de continuité — 14/12/2026

**Ce checkpoint actualise les statuts historiques du dossier sans modifier les orientations validées aux §2–14.** Morris a validé P1–P3 du [contrat physique](contrat-physique-donnees-observabilite-et-finops.md), puis les orientations LIVE-A1–A4 du [dossier d'architecture de l'activité LIVE](contrat-ux-activite-live.md). Il a donné le GO du mandat Cursor de construction intégré de l'ensemble 2 et confirme l'avoir lancé. Il autorise également la consolidation documentaire de reprise. Aucun nouveau GO PR/merge/promotion/effet réel.

### État courant du chantier

- Cartographie AS-IS : investigation code-first (handoff `95b7a6ead69065f11237e8f37fb5009fdb446a42`, blob `8ec744fd2b32431f5c33f1e7919f993bedf0eeb2`), 474 fichiers web/src, 95 routes et 13 domaines recensés ; couverture source statique, pas une preuve exhaustive d'exécution. Conception globale validée en contenu et contrat physique P1–P3 retenu.
- Ensemble 1 : socle construit sur la branche `feat/next-observability-finops`. Migration 033 ajoute quatre colonnes nullables au ledger existant ; pas de nouvelle table, pas de backfill. E1–E6 consolidés ; scopes gen/web/msn, contribution vs détail, transactions par périmètre, qualité de couverture et mesures natives ; restauration de sauvegarde sur base isolée rapportée. C2/C3 satisfaisants à la revue du périmètre inspecté. C1 demeure PARTIAL pour le cas agrégat SDK inconnu déclassant des REQUEST natives certaines (voir §13 du dossier LIVE et §19 du contrat physique). Pas de quatrième cycle autonome : fermeture dans le préflight LIVE. Pas de réception définitive du socle.
- Dernier code DEV rapporté : `5fa6c1630fddbf1404d42a002cb04209a70c0c6d`, arbre web `4378f64b99db0d3e6a2ed04989082224e1cab6db`, BUILD_ID `l4s5Yf2ZMEcOvLze2Oaqr`, 3100/PID 47397, schéma 033, version 0.0.0-dev. RECETTE rapportée 3200/PID 39419, schéma 032, non migrée. Environnements et état local NON OBSERVÉS directement.
- Ensemble 2 : conception fonctionnelle et UX validées, technique documentée ; mandat Critical Cycle 8 lancé par Morris, sur `de79332ff40472484448959a49e8212aeae890e4` (dossier LIVE blob `78c2cf92043a4dc8a667ccf78e75f771b1ed1827`). Construction IN PROGRESS rapportée par Morris ; aucun résultat de construction LIVE ni capture nouvelle encore constaté. Référence unique du mandat : dossier LIVE §1–16, critères LIVE-Q01–16. Revue ChatGPT puis réception Morris sur DEV.
- Ensemble 3 : Consommation et coûts NOT STARTED. Conception puis mandat isolé, sans réintroduire un deuxième ledger ou un calculateur concurrent. Exploiter les données réellement exposées (y compris dictée/transcription, embeddings, vision, WEB, GitHub/Cursor selon mesures disponibles, missions et opérations hors tour). Tarifs non vérifiés, coût partiel/inconnu, unités natives, couverture et absence de double comptage restent des contraintes.
- Qualification intégrée TRA-01 : NOT RUN. Condition avant N08 : expérience LIVE et FinOps reçue, chaînes de traces et attribution vérifiées selon niveaux de preuve, réserves décidées, performance bout en bout, gates Git/ENV-01 et livraison appropriée. N08 utilise l'observabilité pour qualifier la continuité et B1/B2 ; aucune résolution de ces suspicions par le seul enrichissement du suivi.

### Arbitrages LIVE et méthode de construction à conserver

LIVE-A1 : finalité métier provenant de Nora via les opérations/contrats existants + faits déterministes Studio. Aucun appel IA uniquement destiné à observer. LIVE-A2 : chronologie des opérations significatives et consultations réelles, pas journal brut. LIVE-A3 : détails techniques secondaires et à la demande. LIVE-A4 : mêmes données, projection et rendu LIVE/historique. Conserver l'emplacement dans le fil, la DA, l'actualisation et l'historique ; bandeau simple, détail dépliable ; pas de Figma à refaire. Ne pas garder le code obsolète par inertie, ni supprimer une protection ou inventer de corrélation. Conserver le ledger et les stockages existants, pas de nouvelle DDL dans l'ensemble LIVE.

Le mandat autorise le code, tests, as-built et publication du candidat exact DEV sur la branche technique, avec Review Pack FULL et handoff L3 distant. Il ne couvre ni refonte FinOps, ni nouvelle IA, ni changement de politique cognitive, ni PR/merge, ni promotion RECETTE/STABLE, ni release/adoption. La réception appartient à Morris ; une preuve déterministe ne vaut pas preuve LIVE. Si la construction révèle un changement structurant, STOP et arbitrage.

### Références de reprise et gouvernance Git

Dernier main observé : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`. Dernier handoff de socle vérifié à `42cbb153c622d052c9d130ffe0d23110923cd18d`, blob `3281b5d1539d8861abef7032acdd5c4f36bc70db` ; ce n'est pas le handoff du mandat LIVE lancé. Dossier et suivi de construction existants : les lire à la ref réellement applicable, et relire le prochain handoff à son SHA exact avec le candidat réellement servi. Ne jamais confondre l'ancien rapport et le nouveau.

Consolidation documentaire autorisée par Morris, isolée sur `docs/next-tra01-continuity-20261214` à partir de la ref de départ du mandat pour éviter toute concurrence d'écriture sur la branche technique. Elle actualise les statuts uniquement, sans changement de doctrine, contrat structurant, code, tests ou livraison. À la revue, réconcilier avec les as-built Cursor réellement publiés ; n'intégrer que les deltas encore valides sous gate approprié. Les sections antérieures de conception et de preuve restent historiques et opposables à leur date.

**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / NOT RECEIVED ; B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.**
