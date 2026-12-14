# SFIA Studio Next — Cartographie de l'observabilité et de la consommation existantes

| Champ | Qualification |
|---|---|
| Macro-lot | TRA-01 — Traçabilité, observabilité et FinOps — R5 / ML5 |
| Version | 0.1 — DOCUMENTED — cartographie initiale retenue par Morris, réserves maintenues |
| Date | 14/12/2026, Europe/Paris |
| Chemin cible | `projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/cartographie-observabilite-existant.md` |
| Baseline | `main@e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` ; arbre web `4ab502da047d2de160f64f8673f2baa2f43a244e` |
| Rapport d'investigation | [Handoff FULL 95b7a6ea](https://github.com/mcleland147/sfia-workspace/blob/95b7a6ead69065f11237e8f37fb5009fdb446a42/sfia-review-handoff/latest-chatgpt-review.md), blob `8ec744fd2b32431f5c33f1e7919f993bedf0eeb2`, 659 lignes |
| Statut | Investigation recevable avec réserves de complétude. Publication documentaire bornée autorisée par Morris le 14/12/2026 sur la branche dédiée TRA-01 ; aucun GO de construction, décision d'architecture, migration, PR, merge ou adoption. |

## 1. Finalité, périmètre et méthode

Rendre le fonctionnement observable de Studio et Nora intelligible et exploitable : activité actuelle, historique corrélé, ressources, consommations et coûts, erreurs et limites. Le Pilote doit distinguer ce qui est entrepris, effectivement observé, réussi, interrompu ou inconnu. L'opérateur doit pouvoir diagnostiquer un incident sans reconstruire artificiellement les effets métier. L'observabilité ne constitue ni une preuve de qualité cognitive, ni une HumanDecision, ni un verdict D8.

**IN :** toutes les capacités significatives intégrées à Next (D1–D9 et services annexes), transports et frontières internes/externes, traces, compteurs, stockage, corrélation, projections et charge. **OUT :** capture exhaustive des contenus et raisonnements privés, second conducteur, second ledger, gestion financière du compte fournisseur, nouveau collecteur présélectionné, refonte cognitive, N08 et R6. La volonté de Morris est d'obtenir une capacité fluide, utile et proportionnée, sans ralentir la production pour l'observer. Mesurer les coûts techniques de collecte avant d'ajouter des écritures ou des appels. Aucun appel IA uniquement destiné à fabriquer de l'activité.

**Méthode :** inventaire Git et parcours des points d'entrée vers les services, frontières, résultats et observations ; recherche inverse depuis les producteurs ; confrontation aux contrats propriétaires et aux preuves historiques. Cursor rapporte 474 fichiers `web/src/`, 95 routes API et 13 domaines ; ces trois nombres ont été vérifiés indépendamment sur l'arbre Git. Le rapport analyse surtout conversation/FinOps en profondeur et les autres domaines par parcours ; quatre fiches détaillées (Nora, dictée, embeddings, WEB). Il ne fournit pas de registre exhaustif opération par opération, ni d'inventaire vérifiable de tous les call sites, erreurs et consommateurs indirects. Ne pas confondre inventaire et preuve d'exhaustivité. Les assets purement décoratifs sont exclus. Configuration effective, logs locaux, DB, performance et LIVE/REAL non observés dans ce cycle ; les preuves antérieures sont historiques. Git local rapporté par Cursor : `fix/next-product-reliability@03701003`, différence documentaire Roadmap seulement, `.tmp-sfia-review/` non suivi ; aucun changement projet rapporté. La revue ChatGPT initiale n'a exécuté aucun test ni modifié Git ; la présente publication documentaire est distincte.

**Niveaux :** SOURCE CODE OBSERVED = mécanisme lu, non preuve de son exécution ; HISTORICAL EVIDENCE = constat antérieur attribué ; CONFIGURATION DOCUMENTED ≠ configuration effective ; UNKNOWN/NON OBSERVÉ ≠ zéro ou absence. Dans les matrices, C = confirmé directement dans les extraits de code relus par ChatGPT ; H = constat issu du rapport Cursor, à compléter si matériel ; Q = question ouverte. Aucun fait runtime nouveau.

## 2. Socle existant et propriétaires

| Propriétaire | Source / support | Responsabilité | Limite |
|---|---|---|---|
| D3 activité | `conversation/activity-projection.ts` ; `nora_activity_events` | Événements de tour, séquence et état ; restitution fonctionnelle | Activité ≠ vérité de tous les appels ni effet métier |
| D3 travail | `conversation/cognitive-work.ts`, `cognitive-conductor.ts`, `run-nora-cognitive-turn.ts` ; `cognitive_works`, `cognitive_work_checkpoints` | État, ressources, reprise, checkpoints et fencing | Dernier état ≠ journal complet des propositions |
| D3 frontière | `conversation/provider-emission-frontier.ts`, `provider-response-usage.ts` | Admission, réservations, tentatives, usages natifs accessibles, garde et rapprochement des réserves | Mesure volatile/agrégée, information manquante possible |
| D3 missions | `conversation/cognitive-mission.ts`, `cognitive-delegation.ts` | Missions indépendantes et voie asTool ; droits de lecture ; consolidation Nora | Pas de registre durable de missions distinct démontré |
| Comptabilité | `conversation/usage-accounting.ts` ; `provider_usage_observations` | Observations d'usage idempotentes, tarifs, limites et attribution | Observations PARTIAL/UNKNOWN, pas toutes les émissions |
| FinOps | `finops/usage-read-service.ts`, `usage-projection.ts`, `finops-reconciliation.ts` | Projections et rapprochements ; lecture par Pilote | Segments et états de travail parfois trop agrégés |
| Admin fournisseur | `finops/provider-admin-usage-collector.ts`, repository et transport ; `provider_admin_usage_snapshots` | Mesures/coûts fournisseur disponibles par période et périmètre | Comparabilité, permissions, fraîcheur à établir |
| Diagnostic | `lib/observability.ts`, `agents-sdk-tracing.ts`, instrumentation Next | Événements structurés, traces SDK locales, diagnostic technique | Pas de corrélation universelle ni export central démontré |
| D1/D2/D4–D9 | Tables et services propriétaires | Droits, transactions, effets, preuves et provenance | Ne pas dupliquer dans une vérité métier issue des traces |

Les trois grandes familles (activité, usages, diagnostic) sont complémentaires, pas trois ledgers. Les checkpoints, états de tentatives Cursor et événements des sujets constituent également des sources propriétaires à relier lorsque pertinent. Réutiliser les mécanismes natifs avant de proposer un ajout.

## 3. Cartographie fonctionnelle et technique

Chemins relatifs à `web/src/`, sauf indication contraire. Les chemins regroupés sans ligne sont des points d'entrée du rapport, pas une preuve d'exécution individuelle. La matrice doit être enrichie lors de la conception sur les frontières dont la couverture ou le propriétaire reste incertain.

| Capacité / déclencheur | Chaîne et frontières | Observations / restitution existantes | Limite / disposition candidate | Niveau |
|---|---|---|---|---|
| Identité, accès, sessions | Better Auth, OAuth, `/api/auth/[...all]`, `identity/`, provisionnement, sessions/comptes | Erreurs et logs applicatifs génériques ; vérité des sessions | Couverture AUTH inégale ; inventorier succès/refus sans secrets. EXTEND ciblé | H |
| Préparation, projets, portefeuille | Routes `preparations`, `projects`, `portfolio`, services D2, création idempotente | Commandes et transactions D2, activité de préparation | Vérifier les frontières de création/reprise et corrélation ; KEEP propriétaires, EXTEND diagnostic utile | H |
| Conversation et qualification | `conversation/service.ts` → `run-nora-cognitive-turn.ts` → `nora-adapter.ts` → Agents SDK / frontier | Activité, checkpoints, usage, résultats de tour | Modèle appliqué, détail par tentative, limites et attribution. EXTEND | C/H |
| Probes, qualifications auxiliaires, jugements bornés | `bounded-judgment.ts`, qualification initiale et consommateurs cognitifs hors nominal | `bounded_judgment.*`, usages de probes et rattachement existant | Couverture des consommateurs et réutilisations à tracer ; ne pas recompter les probes. EXTEND si écart | H |
| Dictée, Projet et Préparation | `ComposerDictationControl` → routes dictation → admission/session → Realtime WSS | `audio.composer_dictation` et états de session ; coût estimé sur PCM | PARTIAL, session volatile, mesures non attestées et erreurs. EXTEND | C |
| Documents, import et consultation | `documents/`, routes documents, versions, extraction PDF, viewer, stockage, lectures progressives | Versions et événements de consultation, logs ; opérations locales | Séparer découverte/ouverture/lecture réussie ; volumes et coûts locaux non mesurés. EXTEND utile | H |
| Vision ponctuelle | `documents/document-vision-punctual.ts` → fournisseur | `vision.punctual`, tokens disponibles | Modèle appliqué copié de la demande (voir §5). FIX sémantique | C |
| Indexation et recherche hybride | `knowledge/derived-embedding-service.ts`, `derived-embedding-index.ts`, `derived-embedding-pg.ts`, `hybrid-knowledge-search.ts` | `embeddings.derived_query`, `derived_index_rebuild`, `derived_index_upsert` ; PG ou fichier | PARTIAL ; attribution et attestations à vérifier. KEEP index, EXTEND mesure/FIX sémantique | C/H |
| Recherche publique | `conversation/public-web-search-frontier.ts`, `public-web-*` ; Responses + web_search et fetch de sources | `public_web.isolated_search`, opérations de lecture, provenance | Frais WEB non inclus ; opérations != sources lues ; distinction modèle WEB et parent. EXTEND | H |
| Missions spécialisées | `cognitive-mission.ts` indépendant et `cognitive-delegation.ts` asTool | Frontière commune, usage agrégé, registre volatile, activité | Identité mission et branche, chronologie, attribution/complétude. EXTEND | C |
| Connaissances D4 | `semantic-qualification.ts`, `conversation/service.ts`, `knowledge/service.ts`, `journal.ts`, lecteurs | `knowledgeEffects`, stash de qualification, récupération, événements de sujets, acquis et révisions | B1 : projection/couverture des propositions et effets, pas de réécriture D4. EXTEND | C/H |
| Trajectoire D5 | `pilotage/`, routes pilotage, transitions et commandes | État métier, décisions et cycles | Démontrer les traces des admissions/refus significatifs ; KEEP | H |
| Décisions D6 | `decisions/`, admissions d'actes, `human_decisions` | Journal et états d'autorité propriétaires | Ne pas déduire une autorisation d'un log. KEEP | H |
| Réalisation D7 | Routes realization, `execution/cursor-sdk-adapter.ts`, services tentative/STOP, `attempt-observation.ts` | JSON de tentative, rapport SDK, handoff, observations bornées (40) | Consommation interne Cursor inconnue, fraîcheur et corrélation. EXTEND restitution de faits | H/C |
| Résultats D8 | `proofs/realization-bilan.ts`, lecteurs et qualification, pièces, jugement borné/Nora | Bilan, pièces et preuves propriétaires ; usages cognitifs associés selon chemin | Distinguer lecture de pièce, bilan produit et preuve vérifiée. EXTEND corrélation | H |
| Intégrations D9 | OAuth GitHub, `real-github-provider.ts`, REST, publications, réconciliation | `observed_git_facts`, états de tentatives, logs | Pas de ledger usage GitHub ; observer requêtes/latence/refus sans inventer prix. EXTEND | H |
| PostgreSQL / API / stockage | 95 routes, `db/`, services et transactions | Vérités DB, logs et états de réponse | Cataloguer erreurs/latences pertinentes, pas chaque SQL. KEEP/EXTEND | H |
| Administration et collecte | FinOps admin transport, repository, collector, rôles | Snapshots par période ; rapprochement | Fraîcheur, permissions, comparabilité et périmètre facturable. KEEP/EXTEND | H |

Les opérations internes exécutées par Cursor (MCP, modèles, appels tiers) ne sont pas assimilées à des opérations OpenAI effectuées par Studio. Restituer ce que le SDK ou le rapport atteste réellement, sinon UNKNOWN. Une consommation de CPU, disque, réseau, stockage ou quota n'est pas nécessairement un coût direct facturé par requête.

## 4. Dictée : chaîne vérifiée et mesure exacte

La dictée Realtime est hors Agents SDK. `composer-dictation-session.ts` ouvre le transport WebSocket `wss://api.openai.com/v1/realtime?intent=transcription` selon admission, enregistre le modèle retourné par `session.updated` lorsqu'il est disponible, sinon `UNVERIFIED` (L500–502, L579). Le modèle configuré est `gpt-live-transcribe` (rapport Cursor, `composer-dictation-types.ts`). Le transport fixture est distinct du LIVE. Les sessions sont en mémoire ; aucune conservation durable audio par défaut selon le contrat et le marqueur `NO_DURABLE_AUDIO`.

`recordDictationFinops` (L942–1008) calcule : `pcmMinutes = pcmBytes / (COMPOSER_DICTATION_PCM_RATE * 2) / 60`. Pour du PCM 24 kHz, le tarif **interne au code** est 0,017 USD/minute de PCM, arrondi à six décimales. Ce n'est pas une attestation du tarif courant du fournisseur ni de la durée effectivement facturée. La durée de connexion est distincte (`DURATION_MS_…`) ; la quantité PCM est portée par `PCM_BYTES_…` dans les limites. Le champ granularity est **REQUEST**, et non SESSION, bien que l'objet observé soit une session. `inputTokens` et `outputTokens` sont nuls au sens absence de mesure. Le coût reste PARTIAL, UNKNOWN en substitution/absence de PCM estimable. Appel avec attribution projet/préparation/Pilote ; clé stable à partir de la tentative d'émission. Pas d'identité de travail Nora exigée avant envoi du message.

Finalisation, annulation, expiration et échec appellent le writer (L300, 534, 738, 927, 1183) via `void`, donc risque de perte de télémétrie si persistance ou processus échoue. Le statut générique failed recouvre annulé/expiré ; le détail `STATUS_…` permet de distinguer. L'idempotence protège les doublons, pas l'exhaustivité. `finopsPersistFailed` et un log d'erreur existent ; leur restitution/récupération effective reste à vérifier. Ne pas faire une nouvelle transcription ou modifier la politique audio pour diagnostiquer.

**Disposition : KEEP** le transport, le writer et la protection ; **EXTEND** l'exploitation des unités et états déjà disponibles, l'attribution et la couverture ; qualifier la base tarifaire et l'attestation native ultérieurement, sans collecter l'audio. Aucun nouveau tarif arrêté ici.

## 5. Consommations : inventaire, unités, qualité des attestations

| Famille | Unité native ou observable | Écriture / observation | Qualité actuelle (code/rapport) |
|---|---|---|---|
| Nora et jugements bornés | Tokens entrée/sortie, cache et raisonnement si disponibles ; requêtes ; durée | `nora.generate_reply`, `bounded_judgment.*` | Modèle/effort appliqué souvent UNVERIFIED, estimation PARTIAL ou inconnue |
| Missions | Usage enfant agrégé / tentatives associées | Même travail parent, frontière partagée | Pas de ventilation par mission attestée ; coût/modèle par requête à vérifier |
| Dictée | PCM en octets, minutes calculées ; durée session | `audio.composer_dictation` | REQUEST représentant session ; coût PARTIAL ou UNKNOWN ; pas tokens inventés |
| Embeddings | Tokens d'embedding | `embeddings.derived_query`, `derived_index_rebuild`, `derived_index_upsert` | PARTIAL ; modèle fixé à la constante, pas nécessairement attesté ; erreurs/réutilisations à couvrir |
| WEB | Tokens et nombre natif de recherches si fourni ; opérations HTTP et lecture | `public_web.isolated_search` | `WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF`, frais non intégralement couverts |
| Vision | Tokens observés dans réponse | `vision.punctual` | La valeur appliquée est dérivée du modèle demandé ; qualifier couverture image et tarif |
| GitHub | Appels REST, latence, quotas et erreurs | Faits Git/diagnostic, pas d'observations FinOps identifiées | Coût direct non établi ; ne pas inventer 0 USD |
| Cursor | Tentative, événements SDK, durée si mesurée | JSON tentative et restitutions | Modèle/usage/coût interne non établis |
| Infrastructure | CPU, mémoire, réseau, stockage, DB | Diagnostic partiel / métriques natives possibles | Coût indirect et couverture non établis |
| Collecte admin | Coûts/usage sur périodes fournisseur | `provider_admin_usage_snapshots` | Pas un incrément d'usage du ledger ; comparabilité à démontrer |

**Correction de revue :** `derived-embedding-service.ts` L62–118 utilise `DERIVED_EMBEDDING_MODEL` à la fois pour requested et applied ; la réponse `embeddings.create` est lue pour le vecteur et les tokens. `document-vision-punctual.ts` L86–124 construit `usage.model` depuis `input.model ?? "gpt-6.1-terra"`, puis renseigne requested et applied à cette valeur. Le modèle utilisé par configuration n'est pas une attestation du modèle appliqué par le fournisseur. Ce défaut sémantique est à qualifier aussi sur les autres producteurs, pas uniquement Nora. Le tarif demandé peut rester une estimation PARTIAL ; pas de changement arbitraire du catalogue.

**Double comptage :** `usage-accounting.ts` L715–1069 distingue lignes REQUEST et GENERATION_AGGREGATE, clé d'idempotence et rapprochement stable. Les lignes `HTTP_ATTEMPT_CORRELATION_ONLY` ne sont pas des incréments facturables ; `GENERATION_DURATION_ONLY` ne représente pas des tokens ni un coût additionnel (`usage-projection.ts` L28–58, 308–449). Cache et raisonnement sont des sous-ensembles des métriques natives, pas des tokens supplémentaires à additionner. Agrégats de garde opérationnelle, probes réattribués et snapshots administratifs ne doivent pas être sommés avec les lignes billables. Conserver incertitudes et frais non couverts. Vérifier la réconciliation enfant/parent sur le cas Runner indépendant (§6) avant toute affirmation de complétude.

## 6. Délégation cognitive : correction majeure du handoff

Le rapport D.8 décrit surtout une voie séquentielle `consulter_specialiste_lecture` de `cognitive-delegation.ts` (Agents SDK asTool). Elle existe, mais ne couvre pas le chemin ordinaire actuel. Le [Decision Record du 08/12](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/governance/decisions/2026-12-08-delegation-cognitive-parallele.md) valide deux Runners indépendants au maximum (Nora + un spécialiste actif, missions successives possibles), lecture seule, registre volatile, consolidation par Nora.

- `nora-adapter.ts` L1492–1561 : sélection du chemin `ordinaryDelegation` pour le travail durable ordinaire, hors finalisation, spécialiste borné et certaines opérations D8. Ouverture `openMissionTurn`, outils `buildIndependentMissionTools`, contrôle de production non consolidée. Sinon voie asTool existante. Ne pas assimiler les consommateurs.
- `cognitive-mission.ts` L76–207 : identifiant `msn_…`, admission, slot actif unique, `launchSpecialistMission` rend le handle RUNNING sans attendre le résultat ; Runner enfant `runWithCognitiveBranchAsync`. Récupération, abandon et clôture des missions (L209–366). Le parent peut poursuivre son propre travail. Cela démontre la **possibilité statique** de parallélisme, pas un chevauchement LIVE observé ce cycle.
- `provider-emission-frontier.ts` L2583–2674 : store isolé par branche (invocationId/Role), même garde cognitive et contexte durable ; fusion des tentatives et compteurs dans le parent au terme de la branche. `HttpAttemptRecord` L141–183 contient identifiant de tentative, modelHint et mesures, mais pas de lien mission explicite dans cette structure ; réserves durables dans le travail. Ne pas inventer un lien de causalité à partir de l'heure.
- `nora-adapter.ts` L1915–1967 : joint les missions avant la collecte FinOps du résultat du Runner parent ; le writer reçoit modèle/effort de politique parent et `UNVERIFIED` pour applied. `usage-accounting.ts` L915–1069 construit agrégat et lignes de corrélation, avec `observationCommon(input)` pour les métadonnées. **Risque démontré de perte de granularité et d'attribution de modèle**, y compris lorsque des tentatives enfant existent ; couverture exacte des tokens enfant (succès, échec, annulation) à réconcilier avec les compteurs SDK et frontier, pas déclarée fausse ou correcte sans preuve discriminante. Ne pas utiliser les lignes de corrélation comme facturables pour corriger cela.

**Disposition : KEEP** le conducteur et les Runners indépendants ; **EXTEND** la corrélation mission/invocation/requête et la restitution des usages, chronologie et états réellement disponibles ; qualifier un défaut de comptabilisation éventuel avant correction. Ne pas transformer le registre volatile en moteur de missions durable par défaut.

## 7. Allocation cognitive B2 : chaîne et limites

Historique rapporté : 24 demandes Terra le 06/12, 51 le 09/12 ; 206 + 276 + 179 = 661 demandes Luna les 11–13/12. Morris rapporte une activité réduite les 9–10 et reprise soutenue le 11 (N05–N07). Ce sont des demandes observées, pas des attestations de modèles appliqués ni une comparaison d'efficience à complexité égale.

`run-nora-cognitive-turn.ts` L425–434 : une qualification réelle omettant la proposition la remet à null ; si absente ou UNAVAILABLE, conservation. Le commentaire du code indique explicitement le maintien du couple courant sur les ressources. Ce comportement est intentionnel dans le code ; le déclarer bug sans analyse du contrat serait erroné. `cognitive-work.ts` L450–516 enregistre l'état **et** un checkpoint révisionné avec `payloadJson`, cause, tour et génération. Un effacement de l'état courant n'efface donc pas nécessairement une proposition conservée dans un checkpoint antérieur. Examiner ce qui est récupérable avant d'ajouter un historique concurrent. `allocationTrace` L1968 est un snippet de contexte, pas un événement durable structuré démontré. Admission à la frontière suivante du même travail, maintien ou suspension sans substitution silencieuse ; pas de changement au milieu d'un Runner. Le conducteur natif ne relance pas mécaniquement une génération pour consommer une proposition.

**Besoin observable :** proposition réellement émise, admission/refus et raison attestée, couple courant, proposition non consommée ou frontière inexistante, invocation réelle, tentative, modèle demandé/appliqué si attesté, consommation et statut. La non-émission d'une proposition ne révèle pas le raisonnement privé de Nora. KEEP politique et conducteur ; EXTEND la visibilité par réutilisation des qualifications/checkpoints/frontière existants ; corriger seulement une régression démontrée. B2 OPEN / NOT PROVEN.

## 8. Capitalisation B1 : réutiliser les effets existants

Historique : derniers nouveaux sujets 05/12, dernières synthèses 06/12, cinq acquis écrits 13/12 (rapport antérieur). Pas de panne générale démontrée ; entretien des sujets non prouvé.

D4 : lecteurs et contexte → qualification/intents `d4.record_knowledge` → conduction REQUEST_EFFECT qualifiée → effet du propriétaire → sujets, acquis, révisions et Journal. `semantic-qualification.ts` L2012–2048 filtre les propositions autorisées. Le rapport sous-décrit la restitution existante : `conversation/service.ts` L928–931 porte `knowledgeEffects` incluant NOT_EXECUTED/SKIPPED ; L1068–1121 `extractDurableKnowledgeIntentIds` et récupération en lecture seule exploitent `semanticQualification`, `capitalisationAttempted`, `knowledgeEffects` stockés dans `resultJson` et effets connus. Les effets indéterminés restent UNKNOWN. L2346, L2859–3212 : capitalisation liée à réalisation et conduction d'effets D4/D5/D6. Il faut donc inventorier les faits déjà récupérables avant de créer un événement spécifique. Le non-émis n'est pas un événement cognitif mesurable ; distinguer aucune proposition observée, proposition non qualifiée, refusée/non exécutée, effet persisté et observation indisponible.

KEEP D4 et ses garanties ; EXTEND la restitution des propositions/effets existants si nécessaire. Examiner l'accessibilité des lecteurs et l'articulation native D7/D8/qualification, sans imposer de capitalisation automatique, modifier les instructions ni interpréter le langage côté Studio. B1 OPEN / NOT PROVEN.

## 9. Identités, stockage et rétention

| Identité / source | Relation utile | Limite à qualifier |
|---|---|---|
| Lane, SHA source, BUILD_ID | Contexte réel d'exécution et logs | HEAD de branche ≠ runtime ; pas de propagation universelle démontrée |
| Pilote, Projet, Préparation | Portée et attribution des droits/consommations | Observations hors projet ou conflits ; absence de rattachement ≠ gratuité |
| Conversation, tour, message, commande | Entrée de la demande, activité, résultat, idempotence | Un travail peut couvrir plusieurs tours ; un message n'est pas une requête fournisseur |
| Travail, checkpoint/révision | État durable et continuité | Proposition courante ≠ historique complet |
| Invocation, génération, segment | Lien entre Runner, usage et activité | Segment peut regrouper plusieurs requêtes/modeles ; pas la seule unité de lecture |
| Mission, branche parent/enfant | Causalité de délégation et concurrence | Registre mission volatile ; lien durable avec chaque tentative non établi |
| Operation_id, trace/span, attempt_id | Diagnostic et corrélation d'appels | Formats distincts ; tentative D7 ≠ tentative HTTP ; ne pas assimiler |
| Provider request/response ID | Preuve de corrélation distante si disponible | Peut être absent ; ne jamais fabriquer |
| Ressource, source, version/empreinte | Provenance, consultation effective | Source découverte ≠ source lue |
| Décision, mandat, contrat/version, réalisation, rapport, bilan | Effets D6/D7/D8/D9 propriétaires | Trace ≠ autorité ; préserver preuves et droits |

Stockages existants : `nora_activity_events` (tour/seq), `cognitive_works` et checkpoints, `provider_usage_observations`, `provider_admin_usage_snapshots`, vérités métier D1–D9, JSON de tentative Cursor, index embeddings PG/fichier, registre mission et dictée en mémoire, logs `SFIA_OBS` en fichiers JSONL par lane et stdout, tracing SDK local. `lib/observability.ts` L21, 358–384, 456–496 : rétention **14 jours** sur fichiers techniques concernés ; ne pas étendre cette affirmation aux tables ou stdout ; vérifier exécution effective de purge et politique de conservation DATA-01. Aucun nouveau stockage arrêté. Le contrat OBS-02/03 impose une corrélation attestée, jamais inférée d'une simple proximité temporelle.

## 10. Restitution et performance

### Restitution

- Activité Nora : `activity-projection.ts`, routes activity et `NoraLiveActivity.tsx`. ANNOUNCED/OBSERVED/COMPLETED/UNCERTAIN, RUNNING/COMPLETED/FAILED/LIMITED/UNKNOWN. Une activité terminée ne garantit pas la réussite. Fraîcheur et couverture à prouver, surtout sur réalisations longues et spécialistes.
- FinOps : `usage-read-service.ts` L833–969 groupe les lignes par `segmentIndex` et emploie la première ligne du groupe pour modèle/effort ; si plusieurs ressources, projection insuffisante. Préserver la notion technique de segment sans en faire l'unique chronologie. `usage-projection.ts` L766–805 assimile OPEN, RUNNING, SUSPENDED à « En cours » ; donc un travail durable ouvert/suspendu peut apparaître comme actuellement actif. Distinguer état durable, invocation active, lease et interruption. Ce constat est un défaut de finesse de restitution, pas une preuve de processus bloqué.
- Coverage : le dénominateur des requêtes recensées n'établit pas toutes les émissions. Séparer couverture des observations recensées, attribution, complétude financière, fraîcheur et comparabilité fournisseur. UNKNOWN ≠ 0, coût estimé ≠ montant facturé. Le détail technique doit être accessible sans surcharger l'activité nominale du Pilote.
- Durée : distinguer wall-clock du travail, temps de génération cumulé, durée de session et chevauchements. `usage-projection.ts` L449–511 somme les durées des lignes dédiées ; pas une preuve de temps écoulé utilisateur si concurrent.

### Sobriété et points de vigilance

| Mécanisme | Observation statique | Vérification future |
|---|---|---|
| Événements activité | `activity-projection.ts` L80–145 : transaction asynchrone, verrou du tour FOR UPDATE, lecture séquences triées et insert. Plusieurs producteurs peuvent se sérialiser. | Volume par tour, durée et contention, coût de lecture avec historique ; ne pas augmenter fréquence sans preuve |
| Usage FinOps | Writer asynchrone, appels `void` dans Nora/dictée et attentes dans embeddings ; certaines écritures attendues par chemins de rapprochement à identifier. | Latence ajoutée réelle, couverture et perte en crash ; pas de claim « toutes synchrones » |
| Frontière fournisseur | Réservations et règlements durables attendus autour des appels (`provider-emission-frontier.ts` L3146–3184, 3341–3356) | Ne pas confondre sécurité/limites opérationnelles avec télémétrie facultative ; conserver les protections |
| Logs | `appendFileSync` réellement synchrone (L384), redaction et sortie | Volume, latence I/O, fréquence et rétention ; pas de nouvelle écriture lourde par événement |
| Polling / projections | Routes activity et FinOps, agrégations et groupements | Fréquence réelle, coût des requêtes, taille des réponses, pagination et indices |
| Collecte admin et embeddings | Jobs/collecteur, recherche/indexation batch | Fréquence, isolation, cache/réutilisation, frais et charge ; distinguer fonctionnalité métier et observation |

Aucun benchmark exécuté. Exiger une comparaison avant/après sur des parcours représentatifs, en gardant les critères existants, sans inventer de seuil ou prétendre qu'un risque statique est une lenteur mesurée. Pas de nouveau middleware, exporteur, polling permanent ou table par réflexe. Ne pas collecter du détail inutilisé ; agréger quand cela ne compromet pas les scénarios critiques.

## 11. Confidentialité, résilience, autorité

Contrat OBS-01–08 : instrumentation native d'abord, identités séparées, corrélation attestée, états honnêtes, proportionnalité, sécurité, résilience et preuves. Logs `observability.ts` allowlist/redaction et isolation par lane ; `activity-projection.ts` assainit le résumé mais sérialise `detail` fourni : vérifier les producteurs et contenu réel avant toute extension, pas d'assurance de redaction exhaustive. Le rapport relève `STUDIO_NORA_DIAG_EPHEMERAL` (configuration effective NON OBSERVÉE) : qualifier risque de logging sensible et barrières de lane. Tracing SDK local off/local et export distant non prouvé. Rôles FinOps et collecteur admin distincts ; droits par Pilote et projet, conservation du contexte d'origine. Ne jamais collecter prompts, audio, secrets, credentials, cookies ou raisonnement privé. Une défaillance de télémétrie indépendante doit rester visible sans bloquer inutilement l'opération métier ; les réservations, écritures d'autorité et transactions critiques conservent leurs garanties. Toute évolution de persistance, rétention, collecteur, sécurité ou budgets nécessite qualification et arbitrage applicable. Aucun plafond financier, crédit, rechargement ou blocage en dollars ajouté ; compte fournisseur administré hors Studio.

## 12. Matrice consolidée des écarts et dispositions (candidates)

| Sujet | Écart / question | Disposition | Priorité et preuve de sortie envisagée |
|---|---|---|---|
| B2 allocation | Proposition, admission, maintien, invocation pas corrélés historiquement dans une vue commune | KEEP conducteur ; EXTEND projection/trace ; pas FIX de l'effacement sans preuve | Haute : parcours proposition admise/refusée/non consommée ; historique existant exploité |
| B1 capitalisation | Faits D4 et effets connus existent, visibilité de bout en bout incomplète | KEEP D4 ; EXTEND à partir des effets/qualifications existants | Haute : proposition observée → résultat réel ; états inconnus fidèles |
| Multi-agent | Rapport initial incomplet ; chemin indépendant implémenté, ventilation mission et requête insuffisante | KEEP Runners ; EXTEND corrélation ; qualifier FIX comptable si démontré | Haute : chevauchement réel, échec enfant, somme attribuée une seule fois |
| Model/effort applied | UNVERIFIED Nora ; valeurs copiées de la demande sur vision/embedding | FIX sémantique et EXTEND attestation si disponible | Haute : aucun modèle appliqué affirmé sans preuve |
| Consommation par type | Tokens non universels ; audio/WEB partiels, Cursor inconnu | EXTEND unités et limites sur ledger existant | Haute : mesures et coûts identifiables, inconnus distincts |
| Coûts fournisseur | Périodes, périmètres et tarifs parfois incompatibles | KEEP rapprochement ; EXTEND preuve de comparabilité | Haute : pas de somme snapshot+ledger, pas de comparaison fallacieuse |
| Activité LIVE | Fraîcheur/états/chronologie parfois insuffisants | KEEP événements ; EXTEND/FIX ciblé | Haute : progression et états terminaux observés, parent/enfant |
| État des travaux | OPEN/RUNNING/SUSPENDED confluent visuellement | FIX projection, pas machine d'état | Haute : travail suspendu/non actif clairement distingué |
| Détail FinOps | Modèle de la première ligne représente segment hétérogène | EXTEND projection | Haute : ressources distinctes, durée cumulée et wall-clock séparés |
| Corrélation transverse | Identifiants non universellement reliés, erreurs/lectures non toutes restituées | EXTEND sur frontières significatives | Haute : chaîne vérifiable sur un parcours normal et interruption |
| GitHub/Cursor | Faits disponibles, usage/coût non établis | EXTEND visibilité qualitative sans simuler facturation | Moyenne : états/durées/quota attestés si disponibles |
| Performance | Verrous, I/O sync, pollings et agrégations ; pas de mesure | KEEP protections ; SIMPLIFY si coût/doublon démontré | Haute : mesures comparatives, absence de régression significative |
| Logs et traces | Local, rétention fichier 14j, couverture/export incomplets | KEEP, EXTEND seulement besoin démontré | Moyenne : inspection incident avec données sûres |
| Rétention et confidentialité | Portée des données, redaction et purge effective à établir | KEEP invariants ; qualifier | Haute pour toute évolution de collecte |
| AUTH/API/DB et autres domaines | Inventaire général sans carte détaillée de toutes les frontières | EXTEND diagnostic uniquement sur écarts utiles | Moyenne : registre des points critiques et justification OUT |

Aucun REMOVE validé ; aucune nécessité de NEW mécanisme démontrée à ce stade. Ne pas créer un KPI, une table, une infra ou une nouvelle orchestration simplement parce que le rapport utilise EXTEND/NEW CANDIDATE. Priorités proposées par ChatGPT pour discussion, pas arbitrages Morris.

## 13. Conditions de passage à la conception

La cartographie est suffisante pour préparer la conception, avec compléments ciblés dans le même macro-lot (pas de ré-audit général). Avant le choix d'une solution, fermer les inconnues qui conditionnent architecture et charge :

1. Inventaire des producteurs et consommateurs d'usage (normal/échec/annulation, opérations auxiliaires, voie nominale vs fixture). Vérifier exactement les compteurs du Runner enfant et la réconciliation avec tentative native et garde. Ne pas déduire qu'un compteur agrégé est complet ni recommencer la comptabilité.
2. Exploiter les checkpoints et résultats durables D4/D3, puis identifier ce qui manque réellement pour l'historique causal. Ne pas créer une table concurrente si les sources propriétaires suffisent.
3. Vérifier la sémantique requested/applied pour tous les producteurs, les unités de dictée et frais WEB, et les limites du SDK Cursor. Vérifier prix/capacités fournisseur via sources autorisées au moment de la conception, sans effectuer de génération ou collecte facturable non autorisée.
4. Recenser les frontières critiques D1–D9 restantes et les mécanismes d'activité/erreur, notamment d'actualisation des réalisations ; compléter le registre de couverture avec chemins et preuves. Ne pas imposer une instrumentation exhaustive des micro-opérations.
5. Qualifier la charge actuelle et la sensibilité de la sécurité/rétention, puis choisir le minimum d'instrumentation et de projection compatible avec les oracles utiles. Aucune présélection de backend, schéma ou exporteur.

Prochaine capacité : conception intégrée TRA-01 (contrat fonctionnel, UX, architecture technique, preuves et stratégie de simplification), puis construction sous GO distinct. Morris retient cette cartographie initiale et autorise sa publication ; les compléments ciblés, priorités proposées et choix structurants restent à qualifier et arbitrer pendant la conception. N08 vient après réception TRA-01, sur le nouveau projet complexe. B1/B2 non résolus ; CT-10/11, MP-16 et MODEL_APPLIED_UNVERIFIED demeurent à qualifier ; ML5 OPEN, R5 IN PROGRESS, R6 NOT STARTED, NO RELEASE, STABLE NOT AVAILABLE, NOT ADOPTED.

## 14. Références Git pour revue

Toutes les références de code sont à la baseline ci-dessus, sous `projects/sfia-studio-next/`. Lignes précises des corrections de revue :

- [Handoff intégral Cursor](https://github.com/mcleland147/sfia-workspace/blob/95b7a6ead69065f11237e8f37fb5009fdb446a42/sfia-review-handoff/latest-chatgpt-review.md) — sections A–X, fiches et matrice. Sources détaillées et limites du rapport conservées, non reproduites intégralement ici.
- [SEF](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/governance/SEF.md), [Roadmap](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/governance/roadmap.md), [contrat observabilité](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/architecture-technique/contrat-observabilite-transverse.md), [contrat technique allocation/WEB/FinOps](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md).
- [cognitive-mission.ts L76–207](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts#L76-L207) ; [nora-adapter L1492–1561](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts#L1492-L1561) et L1915–1967 ; [frontier L2583–2674](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts#L2583-L2674).
- [Dictée L942–1008](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts#L942-L1008) ; [embeddings L62–118](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-service.ts#L62-L118) ; [vision L86–124](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/documents/document-vision-punctual.ts#L86-L124).
- [État allocation L425–434](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts#L425-L434), L1968 ; [checkpoint L450–516](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts#L450-L516).
- [D4 récupération L1068–1121](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/conversation/service.ts#L1068-L1121) et L928–931 ; [usage L955–1069](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts#L955-L1069).
- [Projection détail L833–969](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts#L833-L969) ; [états L766–805](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts#L766-L805) ; [activité L80–145](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts#L80-L145) ; [logs L358–384](https://github.com/mcleland147/sfia-workspace/blob/e5fe0de5fde9f35de073f3f4116cbdc318b0f26d/projects/sfia-studio-next/web/src/lib/observability.ts#L358-L384).

**Conclusion :** cartographie initiale DOCUMENTED retenue par Morris avec réserves de complétude, publication D1 autorisée sur la branche dédiée. Pas de nouvel audit générique ni de nouvelle architecture présupposée. Les vérifications ciblées restantes sont des entrées de conception, pas des travaux correctifs déjà autorisés.

## 15. Arbitrage Morris du 14/12/2026 — conception globale, construction séquencée

**VALIDÉ EN CONTENU PAR MORRIS — organisation du macro-lot TRA-01.** Morris autorise la publication de la cartographie initiale et l'engagement de la conception fonctionnelle, UX et architecturale de l'ensemble de TRA-01. La cartographie AS-IS reste la référence d'entrée avec ses réserves de complétude ; les constats et orientations candidates ne valent pas validation de la cible. Aucun GO de construction à ce stade.

Concevoir globalement les trois capacités, leurs dépendances, leurs contrats communs (identités, faits, usages, chronologie, états, sécurité, rétention, qualité et performance) et leurs preuves intégrées avant toute implémentation. Construire ensuite séquentiellement, dans **le même macro-lot**, avec des mandats Cursor distincts, et au minimum deux cycles exclusifs de restitution :

| Ordre | Ensemble de construction | Responsabilité et frontière |
|---|---|---|
| 1 | Socle de traçabilité, observabilité et logs | Fiabiliser les faits et leur corrélation, les producteurs existants, l'attribution et la comptabilisation des usages nécessaires aux futures restitutions ; réutiliser les propriétaires et le ledger existants. Pas de refonte UX LIVE ni Consommation et coûts dans ce mandat. |
| 2 | Activité LIVE de Nora | Cycle Cursor dédié, autonome dans son contrat d'acceptation et dépendant du socle commun ; restituer les opérations observées, les états, la fraîcheur et les missions parallèles. Aucune refonte de l'interface Consommation et coûts. |
| 3 | Consommation et coûts | Cycle Cursor dédié à l'expérience FinOps (vue globale, détail par travail et opération, qualité/limites des mesures, états et rapprochements). Utiliser les faits et mesures du socle ; pas de nouveau ledger ni nouvelle instrumentation concurrente, pas de refonte de l'activité LIVE. |

Ce découpage exprime une séparation par résultats utilisateur, pas une séparation en trois architectures ou trois macro-lots. La construction inclut code, tests, documentation as-built et preuves dans chaque ensemble ; revue et gate Morris entre ensembles, qualification intégrée TRA-01 avant N08. Le détail des contrats, frontières et oracles, et la répartition des corrections transverses entre les ensembles seront consolidés durant la conception. Tout écart de socle découvert dans une restitution est traité chez le propriétaire commun avec régression inter-ensembles, sans seconde chaîne de collecte. Ne pas imposer un nombre de micro-cycles artificiel. Priorité au socle commun. Aucun changement de gouvernance normative ou de Roadmap dans la présente publication ; mise à jour de la Roadmap lors du prochain jalon documentaire explicitement autorisé.

Règle de construction : sobriété, mesures utiles, aucune génération IA uniquement pour observer, aucune nouvelle infrastructure, persistance, duplication d'événements ou relèvement des budgets sans nécessité démontrée et arbitrage applicable. B1/B2 non résolus ; TRA-01 en conception, construction NOT AUTHORIZED ; N08 NOT RUN, ML5 OPEN, R5 IN PROGRESS, R6 NOT STARTED, NO RELEASE, NOT ADOPTED.
