# SFIA Studio Next — Dossier d'architecture : délégation cognitive parallèle de Nora

**Version :** v0.5 — 09/12/2026, Europe/Paris (consolidation factuelle de construction, cible et critères inchangés)  
**Statut :** VALIDATED SPEC — IMPLEMENTED au périmètre nominal, E1–E4-A reçus avec réserves ; E4-B ACCEPTED WITH RESERVES (contenu Morris 09/12) ; E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot réceptionné. LIVE parallèle non attesté. NOT ADOPTED.
**Nature :** dossier de construction (contrat fonctionnel et technique de cible, revue d'architecture et impacts). Autorité : [décision du 08/12](../../../governance/decisions/2026-12-08-delegation-cognitive-parallele.md).  
**Rattachement :** R5 IN PROGRESS / ML5 OPEN / N05 ACCEPTED WITH RESERVES ; N06–N08 NOT RUN ; R6 NOT STARTED ; NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.  
**Documents compagnons :** [suivi du macro-lot](suivi-macro-lot.md) (état, preuves, réserves) et [cahier de recette E4-B](cahier-recette-e4b.md).  
**Autorités :** Morris arbitre et autorise ; ChatGPT prépare et revoit ; Cursor réalise et intègre ; le Pilote décide des effets métier ; Nora est l'unique interlocutrice cognitive du Pilote.

## État as-built et sortie de recette — 09/12/2026

N05 ACCEPTED WITH RESERVES — SORTIE DE PHASE VALIDÉE PAR MORRIS ; E4-B ACCEPTED WITH RESERVES (arbitrage de contenu du 09/12) ; E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot délégation parallèle réceptionné ; N05 EXIT VALIDATED WITH RESERVES ; N06 NOT AUTHORIZED / NOT RUN ; N07–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Le présent complément est factuel : aucun changement de cible, architecture, budget, frontière d'autorité, invariant ou critère AC. [Arbitrage Morris](../../../governance/decisions/2026-12-09-reception-delegation-parallele-sortie-n05.md) ; [handoff E4-B 0b222acc](https://github.com/mcleland147/sfia-workspace/blob/0b222accc9d4b6001143b16fdba83f8a91abcc0e/sfia-review-handoff/latest-chatgpt-review.md) ; candidat 8d0b6357, gel fonctionnel e6c42ab7 ; [PR #701](https://github.com/mcleland147/sfia-workspace/pull/701) mergée sur `main@8bd4c59f` ; [CI post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/48311453057) SUCCESS. Arbre applicatif `de725dd3` identique au candidat RECETTE réceptionné `c664fdd9`. E4-A démontre le chevauchement déterministe au périmètre exercé, pas LIVE. S1 réponse favorable avec segment spécialiste (utilité/chevauchement non attestés), S2 investigation multi-sources REAL favorable sans mission observée, S4 production/continuité et refus humain corroborés, mécanisme de lecture intégrale partiellement attesté. Registre des missions volatile par conception : absence de persistance non probante. AC02/03 LIVE non observés/non attestables ; AC10 NOT RUN non bloquant, AC12 LIVE non exercé. Les limites adverses restent. Voir [cahier v0.2](cahier-recette-e4b.md) et [matrice du suivi v0.13](suivi-macro-lot.md). 

L'activité LIVE et FinOps relèvent d'un chantier transverse différé après qualification, pas d'une modification de cette cible. Aucune optimisation, nouvelle réalisation ou promotion autorisée. Réception E4, intégration/livraison et CI accomplies. Prochaine capacité N06 sous contrôles d'entrée et GO REAL distinct ; état local post-merge NON OBSERVÉ. Les sections historiques qui suivent ne sont pas des états courants.

## Checkpoint historique as-built — 08/12/2026

Le présent complément décrit la réalisation rapportée et vérifiée statiquement ; il ne modifie aucun choix de cible, invariant, budget, frontière d'autorité ni critère AC. Les §1–9 ci-dessous préservent la conception initiale, ses risques et ses constats **à leurs refs historiques**, notamment le constat NOT STARTED et l'état synchrone de 7d4e83af. Pour l'état courant et les limites, ce complément et le suivi v0.12 priment. Les as-built techniques de la branche candidate sont à lire à leur SHA ; ne pas assimiler cette branche documentaire à une baseline intégrée.

- **Socle concurrent E1** : frontière d'émission commune ; chaque contact durable réserve, mesure et règle une fois, le conducteur n'incorpore que les reliquats effectivement distincts. Pas de second ledger. E1 reçu à 496af8a3 avec réserves.
- **Délégation E2** : deux Runners natifs indépendants, registre volatile lié au tour, un enfant actif, récupération non bloquante côté lancement, abandon et slot libérés à terminaison. Mission enfant de lecture bornée, pas de production ni Web enfant. Pagination Git textuelle 64k, suite sur commit immuable observé, blob/commit et couverture distincts. E2 reçu à 5b958761 avec réserves.
- **Intégration E3** : chemin conversationnel ordinaire durable avec outils de mission dans nora-adapter, exclus probes, finalizationOnly, spécialiste borné, D8 et consommateurs synchrones hors cible ; le probe de rattachement ne lance pas de mission parallèle hors travail durable. Fermeture jointe avant usages, heartbeat/fencing, budget partagé, sources versionnées, refus de production non consolidée. L'outil de contrat est réservé au contexte projet. Code fonctionnel gelé e6c42ab7 ; nominal 168/64 (156/60 durable + 12/4 probe distinct). E3 construction reçue à b06a4142 avec réserves.
- **Qualification E4-A** : transport IA substitué, SDK natif et services propriétaires/PG ; overlap, sorties D4/Git, bail expiré et refus de renouvellement, refus effectif de production dans un projet, tour COMPLETE sans contrat prématuré. Les dernières corrections sont exclusivement de test et registre ; [candidat 8d0b6357](https://github.com/mcleland147/sfia-workspace/commit/8d0b6357d67c8ad5968e6549900ead1e1504dfef) / [handoff 6d44fdda](https://github.com/mcleland147/sfia-workspace/blob/6d44fdda9a614ae0501e0a92e8fe9347d067f68d/sfia-review-handoff/latest-chatgpt-review.md). Preuves de reprise, variantes batch et budget mixte au bord partiellement couvertes ; aucun PASS global inféré. Voir suivi §6.4 et matrice §7.
- **E4-B** : GO Morris, recette naturelle NOT RUN ; [cahier](cahier-recette-e4b.md), S1–S4, distinction entre preuve déterministe et LIVE/REAL. DEV rapporté 3100 / PID 98561 / BUILD_ID Ie3j_AjhjReFgflOTF8qZ ; modes effectifs et isolation à confirmer. RECETTE protégée ; aucune adoption.

Sources techniques à la ref 8d0b6357 : [conducteur et production](https://github.com/mcleland147/sfia-workspace/blob/8d0b6357d67c8ad5968e6549900ead1e1504dfef/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md), [contrat d'efficience](https://github.com/mcleland147/sfia-workspace/blob/8d0b6357d67c8ad5968e6549900ead1e1504dfef/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md), [adapter](https://github.com/mcleland147/sfia-workspace/blob/8d0b6357d67c8ad5968e6549900ead1e1504dfef/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts), [registre des missions](https://github.com/mcleland147/sfia-workspace/blob/8d0b6357d67c8ad5968e6549900ead1e1504dfef/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts), [test résiduel](https://github.com/mcleland147/sfia-workspace/blob/8d0b6357d67c8ad5968e6549900ead1e1504dfef/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts). Code distant relu ; aucune réexécution des tests ou inspection locale par ChatGPT.

**Trajectoire :** E4-B termine le détour C avant N06, sous contrôle d'entrée et réception Morris ; N06 reste l'objectif prioritaire, NOT AUTHORIZED / NOT RUN. Pas de nouveau hardening, évolution ou refonte préventive. Le dossier ne prononce ni GO de dispatch, ni intégration/promotion, ni ADOPTED.

## 1. Objet, contexte et décision attendue

La délégation existante repose sur un spécialiste natif Agents SDK, appelé comme outil par Nora. Il peut exécuter une mission de lecture bornée, mais Nora attend sa terminaison avant son prochain raisonnement. La protection des émissions IA interdit en outre une seconde génération simultanée. La capacité existe donc en code, sans satisfaire la cible de véritable travail parallèle.

Morris souhaite pouvoir confier à Nora des investigations approfondies, notamment des analyses de conformité entre documents et code Git. Lorsqu'une mission se répartit naturellement en travaux indépendants, le spécialiste doit avancer sur une branche tandis que Nora poursuit son propre travail ; Nora rassemble les deux analyses et fournit une restitution unique. Une lecture simple reste directe. L'objectif n'est pas d'ajouter un agent pour chaque action, ni de multiplier les composants et les cycles. La délégation doit apporter une utilité réelle, idéalement un gain de temps sans perte de qualité ni affaiblissement des protections.

Morris confirme le 08/12 les trois tests naturels de réception du candidat [7d4e83af](https://github.com/mcleland147/sfia-workspace/commit/7d4e83afb91c42eef13a8162c72d16ac29a07ce1) (investigation Git, documents internes dont une révision longue, Exécuter puis Non). Réception fonctionnelle ciblée avec réserves. [Handoff 92372e8a](https://github.com/mcleland147/sfia-workspace/blob/92372e8aeb906173850fbf1145356de9f97532e8/sfia-review-handoff/latest-chatgpt-review.md), blob 03888ee59fdde6dac0f5a8b8e74b3c7d6253d593, et diff distant vérifiés. Les résultats techniques restent rapportés par Cursor, pas réexécutés par ChatGPT ; aucune preuve de dispatch ni clôture globale N05.

Morris valide la solution C bornée : Nora + un seul spécialiste actif simultanément, missions successives possibles, Runners natifs Agents SDK indépendants dans le même tour, registre volatile, lecture seule et droits existants, consolidation par Nora seule, protection et persistance principale communes. Perte du résultat intermédiaire non consolidé au crash acceptée si acquis durables et consommations certaines/incertaines protégés. Pas de nouvelle DB, worker, orchestration générale, UI, mémoire, refonte D7/FinOps ni reprise autonome enfant. Approche A de confirmation inchangée ; pas de nouveau gate humain. STOP si complexité structurante non couverte. Le choix synchrone du 04/12 est amendé pour cette cible uniquement. La construction reste soumise à un GO distinct.

### 1.1 Référentiel immuable

Dépôt `mcleland147/sfia-workspace` ; produit `projects/sfia-studio-next/`.

| Référence | SHA distant vérifié le 08/12 |
|---|---|
| main (N04, PR #700) | `48314eb3f66ce4df7d1b7736196da12d78991cce` |
| Candidat initial étudié, fix/next-contract-reliability-experience | `2e488ab046abfb62a178e2fdf1a6bdf7b049bb00` |
| Candidat technique courant, même branche | `7d4e83afb91c42eef13a8162c72d16ac29a07ce1` |
| Consolidation documentaire N05, docs/next-n05-qualification-consolidated | `063199d5104beff30bf1649b660bfc7cbabb9163` |
| Handoff précédent | `4eddfc806f0d8321a2ed2df4201152b13399f456` |
| Handoff courant | `92372e8aeb906173850fbf1145356de9f97532e8` |

Le [diff des deux candidats](https://github.com/mcleland147/sfia-workspace/compare/2e488ab046abfb62a178e2fdf1a6bdf7b049bb00...7d4e83afb91c42eef13a8162c72d16ac29a07ce1) comporte huit fichiers modifiés : cognitive-policy, d4-read-tools, cognitive-work, deux fichiers de tests, deux notes d'architecture et delivery-history. La délégation, l'adaptateur et la frontière fournisseur n'ont pas changé. Le [handoff courant](https://github.com/mcleland147/sfia-workspace/blob/92372e8aeb906173850fbf1145356de9f97532e8/sfia-review-handoff/latest-chatgpt-review.md) (blob `03888ee59fdde6dac0f5a8b8e74b3c7d6253d593`) est une preuve rapportée par Cursor ; réception naturelle ciblée validée séparément par Morris. Le dossier de [consolidation N05](https://github.com/mcleland147/sfia-workspace/blob/063199d5104beff30bf1649b660bfc7cbabb9163/projects/sfia-studio-next/construction/chantiers-actifs/analyse-conduite-cognitive-et-conversation-nora.md) porte l'historique de la remédiation. Ces deux branches candidates ne sont pas assimilées à main et ne doivent pas être mergées automatiquement entre elles.

Sources de gouvernance vérifiées au candidat technique : [SEF v0.2](../../../governance/SEF.md) (blob `ef85ba1eda6ce5eaddd75eca3ca299a10cd05ad4`), Roadmap (blob `35fcb4089d996be3b9ebd6e2060980414b5cf347`), décisions du 04/12 (blob `02b7ad3b67415316f9ea8eb1f0bca62f7f2fbd1d`), du 05/12 (`8c59a158fae53b40c7e4653b6b82a4a31243fdb8`) et du 06/12 (`34363bcb75be9b4c0d50b0988cab367a25706af1`), conventions de nommage (`9cdd253d84b73260b624c8856a62e6fbb5e7c87e`), ENV-01 (`5d5fa3e50b10060bf9161bac5d22e6650819c477`), product-versioning (`8bc93e0fafac0f981c446e978a37f5f93d183875`), vision-cible/README.md (`3854bf75b321b7d5409807a0116267355764d8b5`). Voir les [sources de gouvernance au SHA étudié](https://github.com/mcleland147/sfia-workspace/tree/7d4e83afb91c42eef13a8162c72d16ac29a07ce1/projects/sfia-studio-next/governance), les [sources Nora](https://github.com/mcleland147/sfia-workspace/tree/7d4e83afb91c42eef13a8162c72d16ac29a07ce1/projects/sfia-studio-next/architecture-technique/nora) et le [conducteur](https://github.com/mcleland147/sfia-workspace/blob/7d4e83afb91c42eef13a8162c72d16ac29a07ce1/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md). Le contrat d'efficience et le conducteur portent les notes factuelles du 08/12. Référentiel fonctionnel applicable : conduite cognitive, consultation D3/D4, production D4/D7, autorité D6 et effets propriétaires D1–D9 ; pas de nouvelle règle métier. R3/Figma : N/A pour une évolution sans changement d'interface. Vision PNG non inspectée directement, README consulté. Le rattachement RG/PF/QA exhaustif exact sera complété si une interface produit est effectivement modifiée ; aucun identifiant inventé.

Agents SDK : version projet identifiée lors de la revue `0.21.0` ; [source Agent.asTool de cette version](https://github.com/openai/openai-agents-js/blob/v0.21.0/packages/agents-core/src/agent.ts#L850-L1065), comportement d'attente du Runner enfant. Vérifier version résolue dans le lockfile local avant réalisation ; aucune mise à niveau SDK présumée nécessaire.

## 2. Contrat fonctionnel validé en cible

### 2.1 Résultat utilisateur

Le Pilote exprime un besoin ordinaire dans la conversation. Nora choisit les moyens adaptés, peut déléguer une partie indépendante d'une investigation à un spécialiste de lecture et continuer son propre raisonnement sans attendre la totalité de la mission. Elle récupère les résultats utiles, croise les constats et répond elle-même, avec sources et limites. Pas de sélection manuelle d'agents, de bouton supplémentaire, de nouveau gate ou d'exigence de délégation sur toute demande.

| Situation | Comportement attendu |
|---|---|
| Question simple, lecture d'un document | Nora traite directement si suffisant |
| Plusieurs documents, code ou sources indépendants | Nora peut lancer une mission cohérente et travailler en parallèle ; la mobilisation doit être naturelle et effective quand le partage apporte une valeur réelle |
| Investigations dépendantes, aucun travail utile en parallèle | Nora peut rester seule ou attendre le résultat de la mission ; ne pas déléguer artificiellement |
| Spécialiste termine avant Nora | Résultat conservé à disposition dans le tour |
| Nora a besoin du résultat avant sa disponibilité | Attente bornée sur la mission concernée |
| Mission échoue/refusée/incomplète | Nora reçoit l'état et les limites, choisit la suite dans les moyens admis ; pas de résultat inventé |
| Mission devenue inutile | Nora peut l'abandonner ; terminaison et usages restent contrôlés |
| Annulation, timeout ou perte de propriété | Pas de nouvelle émission après invalidation effective ; annulation propagée, terminaison contrôlée et état honnête |
| Production documentaire/contrat | Nora seule compose et soumet ; Studio vérifie les contrats existants, sans substitut linguistique ; aucun résultat enfant non récupéré déclaré intégré |
| Redémarrage brutal | Travail principal reprend uniquement sur acquis durables ; mission volatile perdue ; usages incertains non effacés |

Exemple de référence : le Pilote demande une analyse des écarts entre quatre à six documents internes et le code du projet. Nora confie au spécialiste les exigences documentaires référencées, explore le dépôt Git, puis rapproche les conclusions. Ce scénario n'est pas une règle de seuil, ni une fixture, ni un déclencheur lexical. Le spécialiste n'est pas un deuxième interlocuteur et ne produit pas directement un document conservé, un contrat durable, une décision, une mutation Git ou un dispatch.

### 2.2 IN / OUT

IN : délégation lecture interne/Git et analyse bornée, un spécialiste actif simultanément, cycle de vie dans le tour, ressources et accès communs, résultats et provenance consolidés, pagination textuelle Git ciblée (§5.4), intégration et tests, documentation as-built au delivery, livraison DEV exacte et preuves.

OUT : catalogue d'agents, délégation récursive, spécialiste Web ou à droits d'écriture, orchestration cognitive propriétaire, tâches survivant au tour, workers/queue/DB nouvelle par défaut, nouvelle mémoire, refonte FinOps, recalibration des ressources, refonte D4/Git hors évolution ciblée de lecture, refonte sorties structurées, naturalité, nouvelle UX, READY/C5, modification HumanDecision, D7, migration, changement de modèle ou SDK, promotion RECETTE, N06/R6, release. Un besoin réel de sortir de cette frontière impose arbitrage et non anticipation.

### 2.3 Autorités et invariants

| Responsable | Responsabilité unique |
|---|---|
| Pilote | Besoin, arbitrages et autorisation des effets métier |
| Nora | Compréhension, choix de délégation et des moyens, analyse, suffisance, décision de poursuivre/abandonner une lecture, synthèse et production |
| Spécialiste | Mission cognitive déléguée, constats sourcés et limites, lecture seule, sans dialogue direct avec le Pilote |
| Studio | Fourniture des outils, admission technique, contrôle d'accès/ressources, propriété, annulation, persistance, traçabilité, idempotence et matérialisation des effets autorisés |

Un tour utilisateur, un travail cognitif principal, une autorité de production. Les références d'une mission ne sont jamais des droits. La suffisance relève de Nora, pas d'un seuil de fichiers ou d'un contrôle lexical de Studio. La clôture technique n'est pas une qualification métier supplémentaire. Les effets ne sont admis que par les mécanismes propriétaires existants (qualification durable, version/empreinte, mandat, fencing, droits et HumanDecision quand requis). Une source lue n'est pas automatiquement une dépendance d'exécution. Aucun dispatch réel n'est implicite.

## 3. Architecture existante et écarts

Flux courant : route messages -> service.ts (commande/propriété) -> run-nora-cognitive-turn.ts (contexte/attachement) -> cognitive-conductor.ts (segment/checkpoint) -> nora-adapter.ts (Runner principal, outils) -> cognitive-delegation.ts (Agent.asTool) -> frontière fournisseur commune -> résultats, journal, usages -> checkpoint et service propriétaire. Les contextes enfants sont isolés via AsyncLocalStorage ; les compteurs cognitifs sont volontairement communs. Un enfant synchrone termine avant que son appel d'outil retourne. Le SDK peut exécuter des outils en parallèle, mais le prochain raisonnement parent attend leurs résultats. Le contrôle `guard.inFlight > 0` empêche également deux générations IA simultanées. Les deux blocages doivent être traités ensemble.

### 3.1 Cartographie as-built et cible

| Capacité | As-built au 7d4e83af | Cible / disposition |
|---|---|---|
| Agent principal et choix de mission | IMPLEMENTED | Conserver |
| Création dynamique spécialiste, scope documents/git_read/analysis | IMPLEMENTED | Réutiliser |
| Objectif, résultat attendu, allowedRefs (max 8), modèle/effort | IMPLEMENTED | Réutiliser, tester refus et identité des sources |
| Outils bornés et services propriétaires | IMPLEMENTED | Préserver ; renforcer les cas de scope identifiés |
| Invocation Agent.asTool et agrégation SDK | IMPLEMENTED, synchrone | Adapter le cycle de vie et vérifier l'agrégation |
| Lancement indépendant et résultat différé | NON IMPLÉMENTÉ | Construire |
| Raisonnement parent pendant mission | BLOQUÉ PAR L'EXISTANT | Construire + preuve de chevauchement |
| Contextes ALS enfant, protection cumulative partagée | IMPLEMENTED | Réutiliser et adapter les réservations |
| Annulation, refus enfant | COVERAGE existante pour le synchrone | Étendre au mode indépendant |
| Journal sources/versions et checkpoints | IMPLEMENTED | Préserver, vérifier provenance et cohérence |
| Consolidation et production Nora | IMPLEMENTED | Récupération des résultats/abandon avant clôture, maintien des droits |
| Persistance autonome de mission enfant | NON IMPLÉMENTÉ | Non prévue ; reprise du travail principal uniquement |
| Parallélisme cognitif en usage réel | NOT PROVEN | Qualification intégrée + réception LIVE autorisée séparément |

### 3.2 Cœur technique et consommateurs

Les chemins suivants sont relatifs à `projects/sfia-studio-next/web/src/`. Les références de code sont figées dans l'[arbre web/src étudié](https://github.com/mcleland147/sfia-workspace/tree/7d4e83afb91c42eef13a8162c72d16ac29a07ce1/projects/sfia-studio-next/web/src).

| Fichier / responsabilité | Impact proposé |
|---|---|
| domains/conversation/cognitive-delegation.ts (293 lignes, blob c7a1268978a2dfaebf1afbb06074f1f5c35857cd) | Fort : préparer, lancer et récupérer la mission ; conserver factory, admission, outils et fences |
| nora-adapter.ts (2909 lignes, blob 6ed61a1c431ab5b688f568e76d1a1055589e3f2b) | Fort : registre de missions du tour, signal, activation bornée, clôture avant extraction et productions |
| provider-emission-frontier.ts (3188 lignes, blob b233a3b3146929cdc27abfaff7e23d6062d7460b) | Fort : admission concurrente, réservations, settlement, isolation des invocations |
| provider-usage.ts ; usage-accounting.ts | Adaptation ciblée : agrégats, attribution, tentatives, idempotence et couverture |
| run-nora-cognitive-turn.ts ; cognitive-work.ts | Adaptation ciblée : delta unique, état de réconciliation, checkpoint et reprise sûre |
| cognitive-conductor.ts ; cognitive-conductor-terminal.ts ; turn-command.ts ; service.ts | Contrôler propriété et fin de segment, heartbeat, admission des productions ; modifier uniquement si nécessaire |
| cognitive-policy.ts ; cognitive-resources/* | Réutiliser les politiques existantes ; pas de nouvelle calibration ni de changement de catalogue |
| provider-response-continuity.ts ; provider-response-usage.ts | Isolation des chaînes/provider IDs, mesures exactes, pas de réutilisation de chaîne enfant par parent |
| git-read-tools.ts ; d4-read-tools.ts ; history-tools-sdk.ts ; tool-source-journal.ts ; investigation-state.ts | Réutiliser services, contrôler concurrence et provenance ; aucune refonte des consultations |
| cursor-contract-production-tool.ts ; nora-contract-bridge.ts ; document-command.ts ; document-candidate.ts ; qualified-effect-conduction.ts | Préserver l'admission propriétaire, vérifier l'absence de production prématurée |
| mission-continuity.ts ; intent-conduction.ts ; investigation-persistence.ts | Reprise et restitution, pas de spécialiste indépendant sur finalisation |
| activity-projection.ts ; activity-labels.ts ; lib/agents-sdk-tracing.ts | Réutiliser les projections existantes ; corrélation factuelle, pas de nouvelle UX |

Autres consommateurs identifiés : routes messages, activité et récupération by-key, mission-continuation/resume ; pilotage/initial-qualification.ts ; preparation/initial-context-consolidation.ts ; proofs/realization-analysis.ts, d8-cognitive-criterion-eval.ts, d8-evidence-tools-sdk.ts ; execution/cursor-autonomous-restitution.ts ; conversation/bounded-judgment.ts et public-web-search-frontier.ts ; knowledge/derived-embedding-service.ts et hybrid-knowledge-search.ts ; documents/document-vision-punctual.ts ; integrations/resource-service.ts, real-github-provider.ts, authorization-service.ts ; finops/usage-projection.ts, usage-read-service.ts, finops-reconciliation.ts ; db/schema.ts et migrations 020–025 (consultation uniquement). Une relation par service ne signifie pas une modification systématique de ce service. Les routes, écrans, opérations métier, schéma et droits sont préservés par défaut. Les consommateurs indirects non identifiés par la recherche distante seront recensés localement avant modification (voir §9).

## 4. Architecture cible validée en principe

Un Runner Nora principal natif et, si Nora choisit de déléguer, un Runner spécialiste indépendant natif, rattaché au même tour. Une seule mission enfant active initialement, possibilité de missions successives. Pas d'orchestrateur cognitif supplémentaire. Le registre technique en mémoire appartient à l'exécution principale ; il ne possède ni état métier ni durée de vie autonome.

```mermaid
sequenceDiagram
    participant P as Pilote
    participant N as Nora / Runner principal
    participant S as Spécialiste / Runner enfant
    participant F as Frontière et services Studio
    P->>N: Demande d'analyse
    N->>S: Lancer une mission bornée
    S-->>N: Référence de mission (sans attendre le résultat)
    par Analyse Nora
        N->>F: Lectures Git et raisonnements admis
        F-->>N: Sources / résultats
    and Analyse spécialiste
        S->>F: Lectures D4 et raisonnements admis
        F-->>S: Sources / résultats
    end
    N->>S: Récupérer le résultat
    S-->>N: Constats, sources, limites
    N->>N: Consolider
    N->>F: Clôture technique et résultat Nora
    N-->>P: Restitution unique
```

Schéma de responsabilité, pas preuve runtime. Les deux branches partagent les protections et l'accès propriétaire ; elles ont des contextes d'exécution isolés. Le spécialiste n'appelle pas une seconde fois le pipeline complet `generateNoraReply` : cela recréerait une qualification principale et pourrait réinitialiser ou modifier le garde partagé. Réutiliser la construction native Agent et un Runner enfant explicite, plutôt que détacher un appel `asTool` dont le signal et le cycle de vie seraient expirés. Les APIs exactes sont à vérifier dans la version résolue du SDK.

### 4.1 Contrat technique de mission et cycle de vie

Réutiliser le schéma `specialistMissionSchema` (objective max 500, expectedResult max 300, scope, allowedRefs max 8 et propositions modèle/effort), sans élargir automatiquement les scopes. Les noms d'outils envisagés `lancer_mission_specialiste` et `recuperer_resultat_specialiste` sont des propositions, à aligner sur le nommage produit. Le lancement doit retourner une référence opaque et un état factuel, non une réponse fictive. L'admission du modèle/effort et du périmètre précède tout contact. Une seconde mission active est refusée explicitement ou attend la précédente selon un contrat simple ; ne pas créer de queue persistante. Refus et échec restent exploitables par Nora. La récupération est idempotente et limitée au tour propriétaire ; elle attend la même promesse si nécessaire, sans polling fournisseur ni nouvelle génération inutile. Un abandon explicite peut être une variante de récupération, sans imposer de troisième outil. Le résultat contient constats, sources effectivement consultées, couverture, limites et erreur le cas échéant ; pas de production utilisateur ni de chain-of-thought exposée.

États techniques proposés : RUNNING -> COMPLETED / FAILED / CANCELLED ; récupération et abandon identifiés séparément de la terminaison. Tenir un handle de mission (identité locale au tour, périmètre, promesse observée, signal, résultat, état de récupération). Éviter les promesses non attendues ou les rejets non traités. Le retour de l'outil de lancement ne doit pas annuler l'enfant. Le signal est rattaché à l'exécution principale ; arrêt du tour, timeout, erreur fatale ou perte de propriété arrêtent les nouvelles émissions et propagent l'annulation. Le comptage préalable d'entrée doit recevoir le signal effectif ou une garantie équivalente. Toute terminaison doit attendre le settlement local des requêtes/outils actifs ou traiter explicitement un contact distant incertain ; un abort ne garantit pas l'arrêt instantané du traitement fournisseur. Aucun enfant ne doit pouvoir publier un résultat tardif, muter un journal clôturé ou survivre comme tâche active au tour.

Si Nora tente une production ou une fin alors qu'une mission nécessaire n'est pas récupérée, le mécanisme technique doit lui rendre l'état exact et empêcher une consolidation présentée comme complète à tort. La capacité de répondre avec des acquis suffisants ou une limite explicite demeure : Nora décide si une mission est utile, peut l'abandonner, et Studio vérifie sa terminaison, pas sa suffisance intellectuelle. Le traitement ne doit pas reconstituer des boucles d'interprétation propriétaires. Examiner un éventuel tour natif borné de finalisation seulement si nécessaire ; choix exact à qualifier avant code, réserve de restitution réservée à sa destination actuelle.

### 4.2 Activation et non-régression des parcours

Première cible : conversation ordinaire avec périmètre de consultation autorisé, investigation documentaire/Git pertinente. Ne pas exposer les nouveaux outils dans les probes de rattachement, qualifications initiales/trajectoire, restitutions après effet, finalizationOnly, analyse de preuves D8 ou autres consommateurs spécialisés par inertie. Conserver leurs outils et comportements actuels ; la délégation synchrone éventuelle reste inchangée hors cible et ne doit pas produire un second spécialiste concurrent dans la cible. Aucune classification lexicale de la demande, aucun armement par projet ni campagne obligatoire. L'activation est une capacité de la politique/outillage du parcours existant. Nora seule sélectionne la délégation utile ; favoriser naturellement la répartition des travaux indépendants, éviter la délégation cosmétique sur une question simple.

## 5. Frontières techniques et intégrité

### 5.1 Émissions concurrentes (criticité élevée)

[Frontière fournisseur, admission](https://github.com/mcleland147/sfia-workspace/blob/7d4e83afb91c42eef13a8162c72d16ac29a07ce1/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts#L1537-L1910) : `bindCognitiveResourceGuard`, `residualOutputTokens`, `admitCognitiveResourceEmission`, `noteCognitiveEmissionOpened`, `settleCognitiveEmission`, `reserveHttpEmission`, `commitProviderEmission`, `releaseProviderEmission`, `markProviderEmissionUncertain`. Le chemin opérationnel sans campagne est concerné ; les réservations de campagne existantes ne suffisent pas à protéger automatiquement ce chemin. `guard.inFlight > 0` interdit une nouvelle génération ; le reliquat est principalement calculé avec committedTokens + measuredThisRun. Ne pas simplement supprimer la condition.

Exigence proposée : disponible = plafond - consommation acquise/mesurée non doublonnée - engagements actifs - réserve protégée. Admission et engagement atomiques dans le processus, sans await entre contrôle et réservation. Chaque requête porte une identité ; libération/commit/incertain doivent rapprocher sa propre réservation une seule fois. L'entrée mesurée et la sortie maximale réellement opposable sont prises en compte ; en l'absence de borne suffisante, refus honnête. La réserve et les états inconnus/partiels ne doivent pas être absorbés par le spécialiste. Le compteur de génération est distinct du comptage préalable `input_tokens_count` et des 120 segments ; ne pas introduire de conversion arbitraire. Préserver la protection de chaque fenêtre de contexte, modèle/effort, lane, droits, campagne et transport existants. Réservations d'une branche ne doivent pas être libérées par l'autre. En cas d'incertitude, conserver une trace et empêcher une nouvelle émission incompatible avec les protections. Les requêtes auxiliaires (Web, embeddings, preuve, etc.) restent dans les protections appropriées ; une limite de deux branches n'est pas une permission d'ignorer leurs requêtes indirectes.

`invocationChildStore` isole hints, comptage natif et chaîne de continuité ; partage volontaire de cognitiveGuard. `mergeInvocationChild` agrège certains compteurs sans fusionner directement toutes les tentatives HTTP ; préserver isolation et attribution. Ne pas rebind le garde avec `finalizationOnly` sur une mission enfant, ni écraser les informations de l'autre Runner. Vérifier `nativeInputCount` et fingerprint propres à l'invocation ; pas de réutilisation d'une réponse précédente d'un autre agent. Le [comptage préalable](https://github.com/mcleland147/sfia-workspace/blob/7d4e83afb91c42eef13a8162c72d16ac29a07ce1/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts#L2750-L2794) ne transmet pas explicitement le signal initial au fetch interne : risque à reproduire/tester. La trace d'une requête ouverte, terminée ou incertaine doit permettre de prouver le chevauchement réel, avec identité parent/enfant et temps de début/fin, sans publier prompts privés, secrets ou raisonnement interne.

### 5.2 Comptabilisation et continuité (criticité élevée)

La voie séquentielle `Agent.asTool` agrège les usages SDK ; `cognitive-path-delegation.pg.test.ts` attend 120 tokens d'entrée et 48 de sortie (40/16 + 30/12 + 50/20) sur transport substitué. Ce test n'établit pas l'agrégation d'un Runner indépendant. Consolider les usages propres au parent et à l'enfant exactement une fois, y compris si l'un échoue après contact. Ne pas additionner agrégat SDK et lignes facturables de requête ; les lignes HTTP de corrélation ne sont pas des incréments facturables. Conserver modèle réellement appliqué, cache et raisonnement comme sous-ensembles, couverture et inconnus distincts. La durée utilisateur est le wall-clock, pas la somme de deux durées concurrentes.

[Usages](https://github.com/mcleland147/sfia-workspace/blob/7d4e83afb91c42eef13a8162c72d16ac29a07ce1/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts#L977-L1059) : examiner provider-usage, provider-response-usage, `getHttpAttemptsSnapshot`, `summarizeFailedEmissionUsage` et les snapshots parent/enfant. Risque statique : un échec parent peut exclure des tentatives enfant encore dans un registre distinct. Ne pas présenter ce risque comme incident LIVE prouvé. L'agrégat pour le travail et les observations FinOps doivent être cohérents, idempotents, sans inventer des mesures et sans créer un nouveau registre FinOps. Garder l'identité stable de chaque requête/génération ; qualifier les échecs de stockage, y compris ceux dont la consommation fournisseur est incertaine.

[Correctif actuel](https://github.com/mcleland147/sfia-workspace/blob/7d4e83afb91c42eef13a8162c72d16ac29a07ce1/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts#L617-L776) : `nextUsageReconciliation` empêche une restitution partielle de devenir RECONCILED et une mesure ultérieure de masquer une incertitude précédente dans ce chemin ; `accountedRestitutionGenerations` préserve l'idempotence. Ne pas refaire ce correctif. Sur le chemin nominal, `resourcesDelta` ([run-nora-cognitive-turn](https://github.com/mcleland147/sfia-workspace/blob/7d4e83afb91c42eef13a8162c72d16ac29a07ce1/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts#L2068-L2115)) ne propage pas systématiquement l'état durable de réconciliation, et `accumulateResources` accepte le dernier delta. Vérifier et protéger la réconciliation monotone sur tous les chemins touchés par la concurrence, sans refonte. Les appelants ignorent encore le false de `markCognitiveUsageReconciliation` après trois conflits : réserve ouverte, ne pas annoncer un état conservé si l'écriture a échoué. Rechercher une correction locale avec le fencing et les états existants ; si impossible, STOP sur la capacité parallèle et arbitrage, pas de seconde persistance par défaut.

### 5.3 Propriété, interruption et durabilité (criticité élevée)

Le tour a un seuil stale de 20 min ; `service.ts` renouvelle sa commande toutes les 60 s pendant la génération. Le travail cognitif a un lease de 20 min, `heartbeatCognitiveWork` refuse le renouvellement après expiration ; `cognitive-conductor` renouvelle notamment avant un segment. La politique investigation autorise 30 min. Il existe donc un risque statique de durée de segment supérieure au lease en l'absence de renouvellement effectif. Vérifier les chemins locaux complets, renouveler la propriété du travail avec le mécanisme existant tant que l'exécution la détient, traiter le résultat de heartbeat, arrêter les émissions après perte effective de propriété ; ne pas prolonger une exécution abandonnée. Préserver CAS, révisions et fences à l'écriture, reprise et ownership de la commande et du travail. Le Pilote ne doit pas être exposé à un nouveau workflow de verrouillage.

`reconcileStaleRunningCognitiveWorks` suspend un travail expiré et conserve son dernier état durable. Une mission volatile peut être perdue au crash ; les consommations entre checkpoints ne doivent pas être oubliées silencieusement. Réutiliser les états/checkpoints et observations durables pour que la reprise ne parte pas d'un disponible faussement certain. Une trace durable avant émission ou une garantie existante équivalente est à vérifier/qualifier, avec réconciliation du résultat ou de l'incertitude avant autoriser une reprise qui consommerait des ressources. Ne pas prétendre prouver une requête qui n'a pas été observée. Le choix technique exact doit rester dans la persistance existante et sous fencing, sans collision avec les révisions du conducteur. Si une migration ou une infrastructure persistante supplémentaire devient nécessaire, STOP et arbitrage distinct. Perte de résultats intermédiaires non conservés acceptée par Morris le 08/12 sous les conditions ci-dessus ; pas de perte silencieuse d'une consommation.

### 5.4 Consultations, accès et versions

Le spécialiste hérite des outils directs autorisés : `search_project_resources`, `read_subject_knowledge`, `read_project_document_revision`, et périmètre Git borné. Aucun Web, historique libre, production ou mutation. `prepareSpecialistInvocation`, `specialistToolNames`, `fenceSpecialistTool`, `refDenied`, `gitCallAllowed` existants sont réutilisables. Cas à qualifier : `gitCallAllowed` accepte certains appels sans path/ref ; PR, liste de fichiers de PR et refs ne portent pas les mêmes paramètres que read_git_file. Une mission bornée à un fichier ou SHA ne doit pas autoriser par inadvertance une lecture plus large. Refuser ce qui ne peut être vérifié ou adapter localement la restriction à l'opération. Les identifiants documentaires n'impliquent pas une révision unique : conserver et respecter la révision exacte lorsqu'elle est nécessaire. Distinguer droits propriétaires du Pilote (projet, lien Git, token utilisateur, scope D4) et périmètre de mission Nora ; ne pas qualifier cette réserve de fuite inter-Pilote démontrée. Cas des outils `invoke` vs autre forme SDK à vérifier (pas de contournement du fence). Préserver le lease OAuth GitHub et la revalidation des droits ; aucun fallback installation pour les lectures utilisateur.

Les plafonds courants sont 100 appels Git, 50 appels internes, 300000 caractères partagés, 64000 par lecture D4, 32 tours SDK principaux, contexte récent 12000 tokens, réévaluation 1M, administratif 2M, réserve 12000, protection 120 segments, TEST_BOUNDARY distinct, wall-clock 600/600/1800 s. Conserver ces valeurs, sans rouvrir le dimensionnement. Une mission ne recrée pas une enveloppe de consultation ; vérifier le débit au point de publication des résultats, compteurs partagés et métadonnées JSON, notamment lorsque deux lectures asynchrones reviennent simultanément. `search_project_resources` peut appeler la recherche hybride et un embedding (flag OFF par défaut dans le code ; état runtime NON OBSERVÉ), Nora peut aussi consulter le Web via son propre outil. Vérifier les émissions auxiliaires et leur attribution sans autoriser le spécialiste à utiliser le Web. Les services D8 partagent également certains compteurs sur leurs parcours propres ; conserver ces parcours.

Journal : `recordToolSource` et `mergeSourceObservations` fusionnent par source/version et plages réellement observées. Vérifier `sourceIdentity` de `partitionTurnSources` (type/ref sans version directement) et la distinction hérité/observé, partiel/complet, refusé/découvert. Une version différente ne doit pas hériter indûment de la couverture d'une autre. Capturer SHA Git et révision D4 réels ; ne pas geler arbitrairement tout le projet. Un résultat enfant seul ne prouve pas une lecture ; traces outil et sources doivent être cohérentes. Les composants actuels restent propriétaires.

**KNOWN GAP IN C — E2 :** `read_git_file` tronque au début à 8 000 caractères sans offset textuel au candidat 7d4e83af ([code](https://github.com/mcleland147/sfia-workspace/blob/7d4e83afb91c42eef13a8162c72d16ac29a07ce1/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts#L496-L545)). Cible : défaut et maximum 64 000 caractères par lecture textuelle, demande plus petite respectée, offset/continuation explicites, longueur et couverture exactes, bornage sur volume partagé, SHA commit et blob distincts, continuation sur la même version vérifiée. Vérifier la capacité du service GitHub, préserver permissions et PDF/autres formats. Pas de hausse du budget global ni refonte Git. Tester court, >8k, >64k, dernière page, offset invalide, ref mobile/version, droits et concurrence E3 ; E4 vérifie le parcours réel. La couverture D4 reste fidèle aux plages lues ; ne pas annoncer une lecture complète si lacunaire.

### 5.5 Productions, clôture et effets

`submit_cursor_contract_production` journalise une production structurée que le service peut matérialiser même si la sortie conversationnelle échoue, sous réserve d'admission valide. Ce comportement existant doit être conservé hors mission indépendante. Dans le parcours parallèle, une soumission prématurée alors que sa mission nécessaire est encore active/non récupérée ne doit pas contourner le contrôle de fin du Runner. Examiner journal, traitement d'échec et admission durable, pas seulement la réponse nominale. Garantir que les résultats nécessaires ont été récupérés ou les missions explicitement abandonnées, que les exécutions sont terminées et qu'aucune donnée tardive ne contamine la production ; pas de nouveau test linguistique de suffisance. Ne pas laisser une production soumise avant récupération être admise par erreur comme intégrant ce résultat. Nora peut soumettre une production valide sans délégation et conserver une production effectivement admise suivant le contrat existant. Les contrôles propriétaires d'identité, version, empreinte, HumanDecision, droits, mandat, idempotence, STOP et dépendances restent opposables. Pas de READY/C5, pas de nouvelle autorité, pas de changement du moteur D7 ou de la confirmation Exécuter.

## 6. Exigences de qualification et preuves

| ID | Critère d'acceptation | Preuve minimale |
|---|---|---|
| AC01 | Question simple : réponse directe, aucun spécialiste inutile | Test produit + réception naturelle |
| AC02 | Mission pertinente lancée et récupérée ; Nora effectue un nouveau raisonnement pendant qu'elle est active | SDK réel, transport substitué, barrières déterministes ; trace LIVE distincte |
| AC03 | Émissions effectivement concurrentes, identité et intervalles distincts, protection atomique et refus au dépassement | Tests de frontière, ordres de settlement inversés, seuils et réserve |
| AC04 | Consultation réelle de plusieurs sources autorisées et consolidation fidèle des deux analyses | Intégration D4/Git, provenance, scénario Nora LIVE/Git REAL sous GO |
| AC05 | Annulation/échec/refus/abandon : aucune nouvelle émission après invalidation, pas de mission ni de promesse orpheline | Tests avant contact, comptage, requête active, récupération, clôture et perte de propriété |
| AC06 | Usages parent/enfant exacts une fois ; échec et usage incertain conservés, reprise sûre | Tests SDK + PostgreSQL, idempotence, conflits CAS, crash/reprise ciblée, marqueurs partiels |
| AC07 | Périmètres et références respectés, refus hors mission et hors Pilote, pas d'effet enfant | Tests outils/versions/PR, accès, absence de mutation |
| AC08 | Tour unique, clôture/production honnête, pas d'écriture concurrente, récupération durable | Tests conducteur, production typée et erreur parent, document/contrat et autorité préservés |
| AC09 | Parcours mono-agent, probes, restitution, D8, Git/D4, Web et effets existants inchangés | Régression ciblée, tests de référence, typecheck/build |
| AC10 | Gain de temps sur investigation indépendante, qualité des constats non dégradée | Comparaison mono-agent/parallèle à périmètre et sources comparables ; wall-clock, couverture, erreurs, coût/usage observés ; pas de seuil inventé |
| AC11 | Candidat source exact distant, DEV opérationnel au même SHA, handoff FULL, isolation et rollback | Relecture Git, build/runtime, preuves rapportées et réception Morris |
| AC12 | Lecture Git textuelle paginée 64k, même version vérifiée, couverture/budgets/droits exacts | Tests courts/longs, continuation, version mobile, offsets, autorisations, concurrence et E4 |

Ne pas confondre SDK réel avec fournisseur LIVE. Les tests existants de délégation (scope analysis, références vides) démontrent un flux substitué, pas une consultation documentaire réelle du spécialiste. Les preuves de concurrence doivent démontrer un chevauchement des requêtes fournisseur, et au moins un nouveau tour parent avant la fin de la mission, pas seulement deux événements de lancement. Tester les courses via barrières déterministes, pas sleeps arbitraires. La preuve naturelle doit montrer des sources effectivement lues et une synthèse qui exploite les constats enfant, pas une fixture qui force l'usage de l'outil. Un cas sans gain n'est pas automatiquement un défaut, mais un résultat qui n'apporte aucune utilité sur le scénario représentatif ne suffit pas pour l'acceptation. Pas de dépense LIVE, de mutation Git métier ni de dispatch Cursor réel sans autorisation applicable. L'exécution du test et la réception humaine sont des preuves distinctes.

## 7. Risques, réserves et conditions de sortie

| Risque / réserve | Niveau | Traitement / sortie |
|---|---|---|
| R1 double admission ou consommation au-delà de l'enveloppe | Bloquant C | Réservation commune par requête, test simultané aux frontières |
| R2 réserve consommée par enfant | Bloquant C | finalizationOnly isolé, tests refus/usage légitime |
| R3 enfant vivant après fin, annulation incomplète | Bloquant C | signal tour, fermeture/join, test des chemins d'erreur |
| R4 usage perdu, dupliqué, incertain effacé | Bloquant C | agrégation/corrélation et reprise idempotentes, CAS et état honnête |
| R5 crash/lease expiré, nouvel owner concurrent | Bloquant C | heartbeat/fencing, reprise protégée, preuve d'incertitude durable |
| R6 production prématurée | Bloquant C | contrôle technique avant admission, y compris échec parent |
| R7 mission hors périmètre / droits élargis | Bloquant C | restrictions par opération, tests négatifs, services propriétaires |
| R8 concurrence des lectures/versions | À qualifier | débit partagé et provenance exacts ; ajustements locaux |
| R9 saturation/latence, délégation sans bénéfice | À qualifier | erreurs explicites, comparaison réaliste, désactivation/retour au candidat reçu si non pertinent |
| R10 perte d'analyse intermédiaire lors du crash | Dette acceptée sous conditions | Acquis durables conservés, aucune consommation oubliée, reprise du travail principal |
| R11 fenêtre Git 8000 sans offset | KNOWN GAP IN C — E2 | Lecture textuelle 64k et continuation versionnée, AC12 ; non implémenté à 7d4e83af |
| R12 marqueur de réconciliation non écrit après conflits | OPEN — IN C E1/E3 | Traiter avec persistance existante ; STOP si migration/refonte nécessaire |
| R13 test réserve de restitution échoué | OPEN — IN C E1 | Reproduire baseline, vérifier contrat finalizationOnly et plafond réel ; résoudre sans masquer FAIL |
| R14 divergence RECETTE historique | OUT | préserver lane ; pas de correction ni promotion dans C |
| R15 recherche inverse des dépendances incomplète | OPEN, preflight | grep/rg imports et appels locaux à SHA exact, classer les écarts avant modification |

Les risques bloquants sont des invariants de la même capacité, pas des macro-lots autonomes. Aucun engagement sur un gain chiffré ni sur l'absence absolue de migration avant qualification des cas d'interruption. Si la solution bornée nécessite une refonte, une nouvelle DB, des workers ou un changement d'autorité, arrêter et soumettre la décision ; conserver le fonctionnement existant plutôt que complexifier pour atteindre une preuve artificielle.

## 8. Arbitrages de construction validés par Morris le 08/12

- Retenir un seul spécialiste actif, missions successives possibles, native Runner, registre en mémoire lié au tour, aucun orchestrateur cognitif généralisé.
- Autoriser une évolution bornée du choix Agents as Tools du 04/12, sans élargir les responsabilités produit ni les droits de l'enfant.
- Accepter la perte de la mission volatile lors d'un crash uniquement si les acquis et usages durables restent protégés ; aucune reprise autonome enfant en V1.
- Préserver toutes les calibrations déjà arbitrées ; ne pas ouvrir de chantier FinOps, UX, mémoire ou refonte D7.
- Un seul macro-lot avec quatre ensembles intégrés ; profil Critical retenu compte tenu des protections et de la concurrence. Un intégrateur et une preuve de sortie globale. Arbitrage complémentaire Morris du 08/12 : quatre cycles Cursor séquentiels E1–E4, code exact et runtime DEV correspondant + Review Handoff FULL à chaque cycle, revue indépendante et GO avant le suivant. Voir [suivi du macro-lot v0.3](suivi-macro-lot.md), source de pilotage opérationnel. La faisabilité durable décrite au §5 (protection avant contact ou garantie équivalente) est un checkpoint bloquant dès E1 ; intégration complète en E3. Aucune activation nominale de C avant intégration E3. Les critères AC01–AC12 et les décisions d'architecture restent inchangés ; aucune preuve de construction induite.

Ces dispositions sont validées par Morris le 08/12. Lecture Git IN C — E2 : défaut et maximum 64 000 caractères par lecture textuelle, demande plus petite respectée, offset/continuation explicites, longueur et couverture exactes, bornage sur volume partagé, SHA commit et blob distincts, continuation sur la même version vérifiée. Vérifier la capacité du service GitHub, préserver permissions et PDF/autres formats. Pas de hausse du budget global ni refonte Git. Tester court, >8k, >64k, dernière page, offset invalide, ref mobile/version, droits et concurrence E3 ; E4 vérifie le parcours réel. E1 : qualifier et traiter réconciliation nominale, marqueur non écrit après conflits CAS et test réserve finalizationOnly à 1,99 M sans affaiblir les garanties ; E3 : persistance, fencing/heartbeat et continuité. E4 : rejouer ml4c-history-tools.pg.test.ts, ml5-c15-cognitive-work.pg.test.ts, ml5-c22-restitution-cas.pg.test.ts (NOT RUN) et régressions pertinentes. Reproduire les réserves sur baseline avant modification ; distinguer préexistant/régression. Autres réserves N05 et RECETTE ouvertes selon registre ; aucune clôture implicite. Les exemples de signatures et modalités internes restent ajustables dans le contrat validé ; changement structurant sous arbitrage. Revue critique de reprise avant le contrat SFIA v2.6.

## 9. Couverture et limites de la revue

L'arbre distant complet `web/src` au 7d4e83af recense 412 fichiers TS/TSX, dont 214 sous domains et 94 sous app/api. La revue précédente a cartographié 70 fichiers du domaine conversation hors composition visuelle, dictée et éléments éditoriaux non concernés, avec balayage systématique des références et lecture approfondie des chemins critiques ; des consommateurs externes et tests ont été examinés. Ce n'est pas une preuve formelle de couverture de toutes les références inverses. La recherche de code GitHub sur le candidat n'a pas fourni un graphe inverse complet ; certaines lectures groupées ont atteint la limite du connecteur et ont été reprises par groupes restreints. Avant code, Cursor complète une recherche locale des imports, appels, usages dynamiques et consommateurs des symboles cités (adapter, runNoraCognitiveTurn, frontière, guard, journal, persist/usage, lease, production), et confronte à la ref réellement servie. Ce contrôle est intégré au macro-lot, pas un cycle supplémentaire. Écart de périmètre structurant -> STOP. Aucun test exécuté par ChatGPT ; tests et runtime du dernier lot rapportés par Cursor, pas directement observés. État local NON OBSERVÉ. Pas d'analyse visuelle des PNG fondateurs. Pas de modification de code ou d'environnement par cette étude.

**Verdict : STATIC FEASIBILITY — FAVORABLE WITH CONDITIONS / TARGET VALIDATED BY MORRIS / BUILD NOT STARTED.** Réception précédente acquise au périmètre exercé avec réserves ; C non implémentée, non prouvée. Un macro-lot Critical, quatre cycles Cursor séquentiels : E1 socle concurrent, E2 délégation indépendante et lecture Git, E3 intégration Nora, E4 qualification intégrée. Code distant, runtime DEV exact, Review Pack FULL et Handoff publié, revue indépendante et GO Morris à chaque checkpoint ; réception globale après E4. Revue critique de reprise favorable sous conditions ; contrôle des dépendances inverses locales par Cursor dans E1, qualification SFIA v2.6 depuis Git, branche/HEAD/base et mandat explicite. Construction NOT STARTED ; aucune exécution autorisée par le dossier seul. Après réception C, arbitrage Morris de poursuite N06 sous réserve des autres préalables.
