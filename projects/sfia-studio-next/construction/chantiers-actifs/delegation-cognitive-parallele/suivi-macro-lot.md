# SFIA Studio Next — Suivi du macro-lot de délégation cognitive parallèle

**Version :** v0.3 — 08/12/2026, Europe/Paris  
**Statut :** CIBLE, PÉRIMÈTRE ET DÉCOUPAGE EN QUATRE CYCLES VALIDÉS PAR MORRIS / CRITICAL / NOT STARTED. Revue critique de reprise favorable sous conditions ; mandat d'exécution E1 à matérialiser dans le contrat dédié, aucun lancement effectué.  
**Rattachement :** R5 / ML5, entre remédiation N05 et éventuelle poursuite vers N06, sous arbitrage Morris.  
**Référence fonctionnelle et technique unique pour ce lot :** [dossier d'architecture](dossier-architecture.md).  
**Mode :** suivi de construction évolutif, non normatif, pas un prompt Cursor ni une Roadmap concurrente.  
**Intégrateur :** Cursor sous contrat SFIA v2.6 ; Morris décide ; ChatGPT revoit indépendamment le code, la documentation et les preuves.

## 1. Résultat attendu et logique de pilotage

Le Pilote confie une investigation conséquente à Nora. Celle-ci peut mobiliser un spécialiste de lecture indépendant lorsque la demande se prête à une répartition utile des travaux. Elle continue à raisonner et consulter pendant la mission enfant, récupère les résultats, croise les analyses et produit une restitution unique, sans dégrader les capacités ni les frontières d'autorité déjà livrées.

Le macro-lot forme une seule unité de résultat produit. Les quatre ensembles ci-dessous sont des sous-ensembles de construction avec interfaces, responsabilités et critères de sortie. **Arbitrage Morris du 08/12 : un macro-lot produit, quatre cycles Cursor séquentiels, un ensemble par cycle, un contrat borné par cycle, quatre checkpoints indépendants.** E1–E3 : cycle 8 Delivery ; E4 : cycle 9 QA/validation avec bloc livraison DEV ; profil Critical justifié pour chacun. Le cycle suivant ne démarre qu'après revue ChatGPT et GO Morris du checkpoint précédent. Application SEF §4, sans nouveau template ni modification de l'architecture cible. Ne pas séparer cadrage, code, tests et documentation en micro-lots artificiels. Ne pas développer des fondations concurrentes pour la même responsabilité. Si un blocage réellement structurant exige un arbitrage, consigner le point exact, poursuivre seulement les travaux indépendants autorisés et ne pas ouvrir un nouveau chantier de manière automatique.

### 1.1 Références de reprise

| Source | Référence immuable |
|---|---|
| Main | `48314eb3f66ce4df7d1b7736196da12d78991cce` |
| Candidat technique inspecté | `fix/next-contract-reliability-experience@7d4e83afb91c42eef13a8162c72d16ac29a07ce1` |
| Candidat précédent | `2e488ab046abfb62a178e2fdf1a6bdf7b049bb00` |
| Consolidation N05 historique | `docs/next-n05-qualification-consolidated@063199d5104beff30bf1649b660bfc7cbabb9163` |
| Base documentaire v0.2 C | `docs/next-n05-qualification-consolidated@9bdc1fed0dfba02bc6f8ca9ab0771fc97bb688e6` |
| Review Handoff du lot précédent | `sfia/review-handoff@92372e8aeb906173850fbf1145356de9f97532e8` |

Le dossier d'architecture porte les liens, blobs, constats de revue et limites de preuve. Ce suivi ne répète pas la totalité du dossier. Les données Git sont vérifiées le 08/12 ; le futur contrat doit reprendre les refs effectivement courantes et la réception Morris. Le dernier candidat technique n'est pas assimilé à une baseline main. Le handoff de la correction précédente est une source de preuves rapportées ; il ne valide pas à lui seul la réception. Aucun merge entre branches documentaires et techniques n'est demandé.

### 1.2 Préconditions de lancement (pas un cycle supplémentaire)

| Condition | Statut initial | Responsable / sortie |
|---|---|---|
| Réception du dernier lot de consultation/fiabilité | ACCEPTED BY MORRIS WITH RESERVES | 3/3 tests naturels confirmés ; réserves techniques maintenues |
| Décision architecture C | VALIDATED BY MORRIS | [Décision du 08/12](../../../governance/decisions/2026-12-08-delegation-cognitive-parallele.md), un spécialiste dans le tour, pas de reprise autonome |
| Macro-lot C et profil | VALIDATED — CRITICAL | Quatre ensembles, pagination Git et réserves pertinentes IN ; mandat technique requis |
| Git/base/lane de construction | À QUALIFIER | Repo/ref/branche/HEAD/main, diff, état local, worktrees, isolation DEV/RECETTE, paths et rollback |
| Périmètre technique inverse complet | À COMPLÉTER DANS LE CONTRAT | Cursor : recherche locale des imports, appels, imports dynamiques et consommateurs, comparaison avec le dossier ; pas de cycle d'audit séparé |
| Revue critique de reprise | FAVORABLE WITH CONDITIONS | Revue statique ChatGPT du 08/12 : courses admission/récupération, production même batch, durabilité avant contact, ref Git immuable, budget JSON, réserve et décisions ; contrôle inverse local et faisabilité à prouver E1 |
| Contrat externe SFIA v2.6 | NOT GENERATED | Lire routing guide et execution template depuis Git courant ; un seul prompt texte brut complet sous mandat ; ne pas créer un template parallèle |
| Droits et coûts REAL/LIVE | NO GO | Gates séparés selon ENV-01 et autorisations, aucune campagne imposée |

Le preflight local inclut les sources SEF, Roadmap, décisions 04/12, 05/12, 06/12 et 08/12 (cette dernière sur branche documentaire, prioritaire pour C), conventions de nommage, ENV-01, versioning, architecture conducteur/Nora et dossier d'architecture candidat. Vérifier version exacte Agents SDK et lockfile. Recenser les consommateurs de `generateNoraReply`, `runNoraCognitiveTurn`, `buildReadOnlySpecialistTool`, `runWithProviderEmissionStoreAsync`, `bindCognitiveResourceGuard`, `reserveHttpEmission`, settlement, usage snapshots, `recordNoraProviderUsageWithHttpCorrelation`, `recordRestitutionResourceDelta`, `checkpointCognitiveWork`, `heartbeatCognitiveWork`, et journal de production. Lister les chemins nouveaux impactés et leur justification avant modification. Ne pas modifier par défaut les fichiers uniquement consultés. En cas de divergence réelle de contrat, STOP sur la partie touchée, pas de résolution arbitraire.

### 1.3 Baseline à préserver

Le candidat 7d4e83af a livré 100 appels Git, 50 internes, 300000 caractères partagés, 64000 par lecture D4, correction locale de réconciliation des restitutions, et rétablissement de la racine workspace DEV (rapporté par Cursor). 32 tours SDK, contexte récent 12000 tokens, 1M/2M/120, réserve 12000, TEST_BOUNDARY distinct et durées existantes inchangés. Le parcours Oui/Non doit rester conforme à l'approche A : aucune refonte. Pas de modification des agents pendant le lot précédent. Le nouveau travail ne doit ni refaire ces corrections ni augmenter les budgets. Le dossier §7 répertorie les écarts restant ouverts : fenêtre Git 8000, état de réconciliation/échec CAS, test de réserve finalizationOnly, divergence RECETTE. Pagination Git explicitement IN ; autres écarts traités selon arbitrages du 08/12. Réception naturelle 7d4e83af confirmée par Morris le 08/12 (3/3), avec réserves. E1 : qualifier et traiter réconciliation nominale, marqueur non écrit après conflits CAS et test réserve finalizationOnly à 1,99 M sans affaiblir les garanties ; E3 : persistance, fencing/heartbeat et continuité. E4 : rejouer ml4c-history-tools.pg.test.ts, ml5-c15-cognitive-work.pg.test.ts, ml5-c22-restitution-cas.pg.test.ts (NOT RUN) et régressions pertinentes. Reproduire les réserves sur baseline avant modification ; distinguer préexistant/régression. Autres réserves N05 et RECETTE ouvertes selon registre ; aucune clôture implicite.

## 2. Découpage en quatre ensembles intégrés

| Ensemble | Résultat technique | Dépendances | Statut initial |
|---|---|---|---|
| E1 — Socle concurrent | Deux branches peuvent solliciter le fournisseur sous protection commune, avec réservations et mesures intègres | Baseline reçue et mandat de réalisation | NOT STARTED |
| E2 — Délégation indépendante et lecture Git | Nora lance, poursuit son raisonnement, récupère ou abandonne un spécialiste borné ; lecture textuelle Git paginée | Contrat d'exécution E1 ; intégration sur E1 | NOT STARTED |
| E3 — Intégration au parcours Nora | Un travail unique, sources/usages/productions consolidés, propriété et continuité préservées | E1 + E2 | NOT STARTED |
| E4 — Qualification intégrée | Candidat de code exact, DEV fonctionnel, preuves de concurrence et non-régression, handoff FULL | E1 + E2 + E3 ; tests préparés dès le début | NOT STARTED |

Chemin critique : E1 (invariants et contrat de réservation) -> E2 (exécution) -> E3 (intégration) -> E4 (preuve globale). Des travaux indépendants peuvent être anticipés en préparation de tests et de documentation si les interfaces sont stables ; pas d'édition concurrente de la frontière, de l'adaptateur ou des états de travail sans intégrateur unique. Les cycles eux-mêmes ne sont pas parallélisés. Les sous-travaux d'un cycle peuvent l'être uniquement avec interfaces stables, chemins disjoints et intégrateur responsable de la convergence. La pagination Git reste E2. Les protections E1 et la clôture E3 sont nécessaires avant toute activation nominale de C. E1 et E2 livrent un DEV utilisable sur les parcours existants sans exposer C incomplète au Pilote ; E2 prouve les primitives par tests d'intégration, sans parcours produit spécial ni mécanisme de désactivation permanent. Un ensemble peut être IMPLEMENTED localement avant la preuve globale, sans devenir une capacité autonome adoptée. Ne pas considérer la présence des deux outils comme la réussite du lot.

### 2.1 Exécution et checkpoints cumulatifs

| Cycle | Type SFIA v2.6 / profil | Entrée | Exit technique avant revue / GO suivant |
|---|---|---|---|
| 1 — E1 | 8 Delivery / Critical : concurrence, ressources, persistance | Dernier DEV reçu 7d4e83af | Contrat d'admission stable, concurrence déterministe, garanties de ressources, faisabilité durable établie |
| 2 — E2 | 8 Delivery / Critical : droits, isolation et cycle de vie | SHA E1 revu et autorisé | Lancement, nouveau raisonnement parent, récupération/abandon, pagination Git versionnée ; C non exposée en nominal |
| 3 — E3 | 8 Delivery / Critical : autorité, persistance, production | SHA E2 revu et autorisé | Intégration complète, SDK réel sur transport substitué + PostgreSQL isolé ; non-régression cumulative |
| 4 — E4 | 9 QA/validation + livraison DEV / Critical : intégration, isolation, preuves | SHA E3 revu et autorisé | Couverture AC01–AC12, candidat final réceptionnable, preuves techniques et limites LIVE distinctes |

Un seul fil de construction cumulatif à partir de `7d4e83afb91c42eef13a8162c72d16ac29a07ce1`. Nom de branche de construction proposé : `feat/next-parallel-cognitive-delegation`, à confirmer par le mandat du contrat E1 ; aucune création ni push code par cette consolidation. Ne pas merger la branche documentaire dans la branche code pour lire les sources. Un checkpoint Git distant immuable par cycle, ancêtre du suivant ; pas de rebase/force push/PR/merge intermédiaire ni branches concurrentes. Base reçue 7d4e83af = rollback global ; chaque cycle identifie également le dernier checkpoint DEV utilisable. Ne pas considérer une livraison intermédiaire comme réception C ni GO N06.

### 2.2 Contrôle d'exhaustivité et relecture indépendante

À chaque cycle : preflight local Git/ENV et périmètre inverse ; contrat limité à l'ensemble courant, chaque ligne E1.1–E1.8, E2.1–E2.7 ou E3.1–E3.8 (E4 : §6 et AC01–AC12) traitée explicitement. Les 23 lignes de construction restent opposables ; les précisions de revue sont des conditions d'acceptation. Pour chaque exigence, produire : état (réalisé, partiel, non réalisé, non applicable justifié), chemin/symbole et diff, commandes/tests réellement exécutés, résultats, preuve immuable, réserve/impact et exit. Les preuves incluent cas négatifs et courses, pas seulement nominal. Tests de l'ensemble et non-régression des acquis antérieurs dans le même cycle ; synchroniser les sections as-built concernées et enregistrer chaque livraison selon versioning. Pas de micro-cycle documentaire ni correction opportuniste hors périmètre.

Chaque cycle de développement publie le code exact du runtime DEV sur la branche autorisée, livre DEV opérationnel au même SHA et publie le Review Pack FULL/Handoff dans le cycle (§6.2). ChatGPT confronte le handoff au diff et au code distant complet, y compris les dépendances non modifiées pertinentes ; une lacune du handoff reste un défaut contractuel même si le code est accessible. L'état local ou la santé runtime ne sont pas réputés observés directement par ChatGPT. Morris décide du passage au cycle suivant après cette revue. Un PASS Cursor global sans preuve par ligne ne suffit pas. Si résultat incomplet : corriger dans le contrat de l'ensemble sous GO adapté, ne pas reporter implicitement à E4. Aucun cycle suivant en cas de blocage. Les prompts ultérieurs sont préparés seulement après revue du checkpoint réel.

## 3. Ensemble 1 — Socle concurrent

**Objectif :** rendre la frontière fournisseur et la consolidation des ressources compatibles avec deux branches cognitives simultanées, en réutilisant les mécanismes déjà présents. Référence architecture §§3.2, 5.1–5.3 ; AC03, AC05, AC06, AC09 ; risques R1–R5, R12–R13.

### 3.1 Travaux de construction

| Réf. | Travail / résultat attendu | Zone propriétaire |
|---|---|---|
| E1.1 | Documenter le contrat exact d'admission/settlement opérationnel, campagnes et non-campagnes ; distinguer génération, comptage préalable et requête auxiliaire | provider-emission-frontier.ts |
| E1.2 | Adapter la condition inFlight et le calcul du reliquat ; tenir compte des engagements actifs et de la réserve protégée ; contrôle + réservation atomiques, sans await intermédiaire | provider-emission-frontier.ts |
| E1.3 | Associer réserve/commit/release/uncertain à une identité de requête ; un settlement unique, aucun débit de la mauvaise branche, traitement des erreurs avant et après contact | provider-emission-frontier.ts |
| E1.4 | Isoler modèle, effort, nativeInputCount et chaîne Responses de chaque invocation ; partager exclusivement le garde commun voulu, ne pas rebind finalizationOnly par l'enfant | provider-emission-frontier.ts, provider-response-continuity.ts si nécessaire |
| E1.5 | Propager annulation au comptage préalable et vérifier l'absence de nouvelle émission après invalidation ; préserver les refus réels, la protection de contexte, modèle/effort, lane, TEST_BOUNDARY et campagne | frontière et consommateurs directs |
| E1.6 | Définir les mesures et l'identité de consolidation parent/enfant ; inclure les tentatives d'un enfant ayant échoué avant clôture parent ; distinguer agrégat SDK, observations facturables et lignes de corrélation | provider-usage.ts, provider-response-usage.ts, usage-accounting.ts |
| E1.7 | Vérifier les consommateurs auxiliaires : Web direct, embeddings de recherche hybride, preuves, qualification et restitution ; ne pas créer de nouvelle voie d'émission hors garde | frontière et services concernés, changements localisés uniquement |
| E1.8 | Reproduire FAIL finalizationOnly à 1,99 M ; traiter réconciliation nominale et échec marqueur CAS dès E1 ; qualifier précocement la faisabilité de protéger durablement les consommations certaines/incertaines entre checkpoints, sans affaiblir les garanties ; raccordement complet au conducteur en E3 | frontière, usage-accounting.ts, cognitive-work.ts et consommateurs |

**Précondition technique bloquante dès E1 :** vérifier avant de bâtir la suite la protection durable d'une tentative avant contact fournisseur (ou garantie existante équivalente), l'identité et la réconciliation des consommations connues/incertaines après crash entre checkpoints, sous persistance et fencing existants. Fournir chemins, invariants, preuve ciblée de faisabilité et limites ; pas de simple promesse de résolution E3. E3 réalise l'intégration complète au conducteur. STOP C et arbitrage si migration, nouveau ledger, nouvelle infrastructure ou refonte structurante nécessaire. Ne pas construire E2 sur une hypothèse non qualifiée.

**IN :** mécanismes de ressources et frontière ; pas de nouvelle calibration. **OUT :** modification du catalogue/tarifs, FinOps généralisé, nouveau ledger ou stockage, modification du SDK, orchestration, effets métier. E1 ne lance pas une mission cognitive indépendante en usage nominal ; il fournit le contrat technique pour E2.

### 3.2 Contrat d'interface livré à E2/E3

Un Runner enfant peut être admis dans un contexte propre lié au garde existant ; chaque requête admet ou refuse de manière explicite et traçable, avec réservation unique et settlement exact. Le résultat expose ou permet de récupérer des observations par identité, utilisables même sur un échec. Aucun contexte enfant ne change la politique de finalisation du parent. Les API exactes restent celles du code existant adaptées au besoin ; aucun nouveau nom de composant imposé avant inspection. Ne pas confondre nombre de branches, nombre de générations actives, appels de comptage et segments. Les requêtes auxiliaires restent prises en compte.

### 3.3 Validations E1

- Deux requêtes Nora/enfant sont simultanément ouvertes sur un transport déterministe ; ordre de terminaison inversé, une réussite et un échec, refus si la somme dépasserait le reliquat, protection de la réserve.
- Refus légitime ne réserve pas de ressources ; libération avant contact distincte de l'incertitude après contact ; pas de double règlement ni de fuite de slot. Comptage d'entrée indépendant et fingerprint exact ; annulation pendant le comptage ; refus de modèle/effort/lane inchangé.
- Usage connu, partiel, inconnu ; contexte enfant et parent isolés, agrégats cohérents sans double compte ; régression mono-agent et campagnes. Réserve finalizationOnly : reproduire sur baseline le test échoué rapporté (1 990 000 tokens), qualifier l'oracle vs l'autorisation de restitution dans la réserve restante (10 000 sous plafond 2M), garantir plafond administratif et absence d'accès enfant à la réserve ; ne pas modifier le test pour dissimuler un défaut. Reproduire aussi l'incertitude nominale et le false après conflits CAS ; qualifier la propagation du marqueur, le refus/fencing et le comportement de reprise. Montrer la faisabilité durable en test ciblé avec persistance existante.
- Préparer les preuves de durée et d'identité des deux requêtes sans log de prompts ou secrets. Préserver les projections FinOps, durées et coûts partiels honnêtes.

Tests existants à enrichir : `cognitive-resource-guard.test.ts`, `ml5-provider-emission-frontier.test.ts`, `ml5-provider-sdk-frontier.integration.test.ts`, `ml5-provider-response-continuity.test.ts`, `ml5-provider-response-usage.test.ts`, `ml5-e03-usage-accounting.test.ts`, `native-nora-integrated-reserve.integration.test.ts`. Tous chemins sous `web/tests/unit/`. Vérifier les noms réels au HEAD de construction.

**Sortie E1 :** contrat stable consommable par E2, invariants de concurrence démontrés en test déterministe, aucune protection réduite, faisabilité durable établie et réserves E1 traitées ou blocage explicite ; publication exacte et revue §2.2/§6.2. Si l'admission concurrente ne peut être rendue sûre sans refonte structurante, STOP C ; ne pas construire une délégation cosmétique ou supprimer les garde-fous.

## 4. Ensemble 2 — Délégation indépendante et lecture Git

**Objectif :** Nora dispose d'un moyen de lancer un spécialiste qui ne bloque pas son prochain raisonnement, puis de récupérer le résultat ou d'abandonner la mission. Référence architecture §§2, 4, 5.4 ; AC01, AC02, AC04, AC05, AC07, AC12 ; risques R3, R7, R8, R9, R11.

### 4.1 Travaux de construction

| Réf. | Travail / résultat attendu | Zone propriétaire |
|---|---|---|
| E2.1 | Réutiliser factory Agent, `specialistMissionSchema`, admission modèle/effort, sélection d'outils et fences ; confronter les primitives natives au SDK verrouillé | cognitive-delegation.ts |
| E2.2 | Lancement indépendant dans le contexte enfant E1, sans attendre la totalité de l'analyse ; référence opaque au tour ; une mission active au plus initialement ; admission atomique avant tout await, deux lancements simultanés ne peuvent acquérir le même slot | cognitive-delegation.ts / nora-adapter.ts |
| E2.3 | Gestion minimale de la promesse, états, identité, résultat et récupération et abandon idempotents même concurrents ; refus pour mission hors tour/inexistante ; abandon possible sans nouveau système de jobs | délégation + adaptateur |
| E2.4 | Signal enfant rattaché à la durée du tour, et non au seul outil de lancement ; gérer refus, erreur, timeout, résultat tardif, rejets de promesses, arrêt explicite | délégation + adaptateur |
| E2.5 | Restreindre les opérations accessibles ; tester et renforcer localement cas Git sans path/ref (PR, refs, commit), document et révision, discovery bornée ; services propriétaires restent opposables | cognitive-delegation.ts et tests |
| E2.6 | Exposer les outils de lancement/récupération uniquement dans le parcours nominal autorisé ; adapter les instructions Nora : lecture simple directe, travaux indépendants substantiels répartis quand utile, consolidation ; aucun seuil lexical ou moteur propriétaire | nora-adapter.ts, politique seulement si nécessaire |
| E2.7 | Lecture Git textuelle : défaut/max 64k, demande plus petite, charOffset et prochaine page explicites, longueur/couverture exactes, même commit immuable vérifié malgré déplacement de la branche, SHA blob distinct, autorisation de la continuation liée au ref initialement autorisé sans élargissement de scope, droits et volume partagé préservés | git-read-tools.ts, services propriétaires et tests ciblés si nécessaire |

**IN :** scopes actuels documents/git_read/analysis, mission en lecture seule, résultat sourcé et pagination Git ciblée (AC12). **OUT :** outil d'écriture enfant, Web enfant, récursion, plusieurs spécialistes simultanés, tâches persistantes, nouveau catalogue, worker, interface utilisateur, nouvelle qualification cognitive ou production autonome. Aucun appel direct au pipeline complet generateNoraReply pour l'enfant. Le choix du nom et de la signature concrète des outils respecte les conventions de responsabilité produit ; les exemples du dossier ne constituent pas des noms normatifs.

### 4.2 Contrat livré à E3

Le lancement retourne rapidement l'identité/état de la mission, et non ses conclusions ; le Runner parent reste disponible. La récupération rejoint la même exécution et retourne un résultat exact ou son échec, sans relancer le spécialiste par défaut. La terminaison et l'utilisation du résultat sont distinctes. Un registre appartenant au tour permet d'identifier toutes les missions encore actives/non récupérées, d'arrêter et d'attendre leur terminaison avant clôture. Les traces distinguent lancement, fournisseur contacté, source consultée, résultat terminé et récupération effective. Le résultat n'est pas un effet applicatif. La capacité E2 ne devient disponible au Pilote qu'après intégration E3 et qualification.

### 4.3 Validations E2

- Une question simple ne mobilise pas automatiquement un spécialiste. Une mission substantielle peut réellement lancer l'enfant puis permettre un autre tour de raisonnement Nora. Cas enfant plus rapide, parent plus rapide, refus seconde mission active, deux lancements réellement simultanés avec un seul admis, récupération répétée/concurrente, course récupération/abandon, échec et abandon.
- Refus modèle/effort, accès hors mission/identité, référence/revision hors périmètre, pas d'effet enfant, pas de récursion. Tests de PR, ref, commit et chemin ; pas de lecture implicite au-delà de la mission. Préserver les permissions du Pilote.
- Annulation avant lancement, pendant génération et entre outils ; résultat tardif ignoré après clôture ; aucune exécution orpheline. L'outil de lancement terminé ne doit pas annuler un enfant encore légitime.
- Parent et enfant utilisent le SDK réel et le garde E1. Les tests injectent un transport substitué pour provoquer et observer la concurrence sans appel facturable non autorisé.
- Lecture Git : court, >8k, >64k, dernière page, demande plus petite, offset invalide, ref mobile/version, droits ; couverture et prochain offset exacts. E3 : débit concurrent partagé et provenance.

Tests à réutiliser sous `web/tests/unit/` : `cognitive-delegation.test.ts`, `cognitive-delegation.integration.test.ts`, `cognitive-delegation-cancel.integration.test.ts`, `cognitive-delegation-refusal.integration.test.ts`, `ml5-provider-sdk-agents-tool-loop.integration.test.ts`. Enrichir les cas de lecture concrète : les tests actuels avec scope analysis et allowedRefs vide ne suffisent pas.

**Sortie E2 :** mission indépendante lancée/récupérée, chevauchement technique possible et prouvé avec E1 ; aucune extension de droits ; cycle de vie borné. Ne pas déclarer la capacité utilisable de bout en bout tant que E3 n'est pas intégré.

## 5. Ensemble 3 — Intégration au parcours Nora

**Objectif :** conserver un seul travail cognitif et une seule autorité de production, en intégrant les résultats et usages du spécialiste à la restitution et aux effets gouvernés. Référence architecture §§4.1–4.2, 5.2–5.5 ; AC04–AC09 ; risques R3–R8, R10, R12.

### 5.1 Travaux de construction

| Réf. | Travail / résultat attendu | Zone propriétaire |
|---|---|---|
| E3.1 | Intégrer le registre de missions à la fin normale et exceptionnelle du Runner ; empêcher l'enfant de survivre à la clôture, attendre le settlement local et qualifier les contacts incertains | nora-adapter.ts, cognitive-delegation.ts |
| E3.2 | Consolider une seule fois les usages E1 parent/enfant dans le résultat principal et `resourcesDelta` ; préserver états PARTIAL/UNKNOWN/UNRECONCILED, cache et compteurs | provider-usage.ts, usage-accounting.ts, run-nora-cognitive-turn.ts, cognitive-work.ts |
| E3.3 | Reprendre heartbeat et fencing existants : durée 20 min du lease travail vs 30 min profil investigation, renouvellement actif et arrêt sur perte de propriété ; éviter collision avec la commande conversationnelle | cognitive-conductor.ts, cognitive-work.ts, turn-command.ts/service.ts si nécessaire |
| E3.4 | Traiter crash/reprise sous modèle durable actuel ; conserver acquis persistés et rendre visibles usages incertains entre checkpoints ; vérifier conflits CAS et marqueur non écrit ; STOP si nouvelle DB nécessaire | cognitive-work.ts, conductor, usage-accounting et persistance existante |
| E3.5 | Vérifier budgets de lecture partagés au point de publication, y compris réponses concurrentes et charges JSON réellement publiées (métadonnées/provenance incluses), réservation/débit atomique avant publication, pas de simple clamp après dépassement ; adapter localement si nécessaire ; pas de recalibration | git-read-tools.ts, d4-read-tools.ts, history-tools-sdk.ts si directement concernés |
| E3.6 | Consolider sources et couverture réelle par SHA/révision ; distinction hérité/observé, refus/découverte/lecture, provenance et limites ; revalidation des droits Git/D4 | tool-source-journal.ts, investigation-state.ts, services propriétaires |
| E3.7 | Protéger la clôture et la production typée : résultats nécessaires récupérés ou abandonnés, aucune soumission prématurée admise comme consolidée, même en erreur de sortie finale ou batch SDK mêlant lancement/récupération/production ; une terminaison tardive ne valide jamais rétroactivement une soumission prématurée ; préserver admission et fencing métier existants | nora-adapter.ts, cursor-contract-production-tool.ts, service.ts/bridge uniquement si nécessaire |
| E3.8 | Préserver mono-agent, qualification de rattachement, initialisation, trajectoire, D8, restitutions après effet, document/contrat, HumanDecision, Git et Web direct. Utiliser activité/traces existantes pour corrélation | consommateurs recensés, pas de modification systématique |

**IN :** intégration de la nouvelle capacité et des protections qui conditionnent son intégrité. **OUT :** persistance autonome enfant, nouvelle mémoire, nouveau gate humain, READY/C5, réforme des sorties structurées, naturalité, UX, D7, nouveau moteur documentaire/FinOps. Le spécialiste n'écrit pas. Les effets propriétaires restent sous leur contrôle actuel ; la fermeture des missions est un contrôle d'intégrité technique, non une nouvelle décision de suffisance cognitive.

### 5.2 Validation E3

- Intégration sur PostgreSQL isolé : un seul travail, checkpoint cohérent et révision/owner corrects. Une autre demande ou un propriétaire révoqué ne peut pas récupérer la mission ni persister des effets. Cas timeout, perte de lease, reprise du travail et interruption brutale avec consommation inconnue ; aucun usage perdu, masqué ou compté deux fois. Pas de migration ni réinitialisation de données existantes.
- Consolidation réelle de sources D4/Git sur plusieurs références autorisées, versions distinctes, pas de fausse couverture intégrale. Deux retours de lecture simultanés au bord de la capacité ; pas de débit concurrent du même disponible. Régression du renouvellement OAuth GitHub et droits projet. Recherche hybride si activée et Web parent ne contournent pas le garde.
- Contrat ou proposition finale valide après récupération ; cas production avant récupération et erreur parent, lancement/récupération/production dans le même batch et résultats tardifs, mission abandonnée, réponse partielle légitime, effets déjà admis non rejoués. Conservation documentaire et confirmation d'exécution préservées. Aucun dispatch réel.
- Non-régression des consommateurs partagés (probes, qualification initiale, D8, restitution, mono-agent). Absence de nouvelle mission indépendante sur finalizationOnly, droit de réutiliser la réserve uniquement selon contrat actuel.

Tests de référence : `web/tests/integration/cognitive-path-delegation.pg.test.ts`, `ml5-c24-fencing-lease.pg.test.ts`, `ml5-cognitive-failure-continuity.pg.test.ts`, `nora-restitution-resource-cas.pg.test.ts`, `ml5-c15-cognitive-work.pg.test.ts`, `ml5-c16-cognitive-ownership.pg.test.ts`, `ml2-turn-command.pg.test.ts`, `ml5-e03-usage-idempotence.pg.test.ts` ; unit `ml5-c15-cognitive-conductor.test.ts`, `ml5-a5-cognitive-conductor-terminal.test.ts`, `ml5-investigation-state.test.ts`, `nora-restitution-resource-continuity.integration.test.ts`, tests de production typée, Git/D4, traces et autorité associés. Les cas historiques échoués sont recensés et distingués des nouvelles régressions ; un échec non expliqué n'est pas PASS. Vérifier les chemins exacts au HEAD futur.

**Sortie E3 :** parcours complet intégré en preuve déterministe/SDK réel avec transport substitué, pas d'enfant survivant au tour, aucune mutation concurrente ni fausse réconciliation, conservation des autorités et des chemins mono-agent. Les acquis de E1 et E2 restent vérifiables. Toute modification factuelle de l'architecture doit être synchronisée dans le même lot sous mandat adapté.

## 6. Ensemble 4 — Qualification intégrée et livraison

**Objectif :** fournir une capacité concrètement exploitable par Morris, avec code exact accessible à ChatGPT et preuve de fonctionnement réel distincte des tests. Référence architecture §6 ; AC01–AC12. E4 n'est pas un lot documentaire indépendant : les tests sont préparés dès chaque ensemble, intégrés et rejoués ensemble sur le candidat final. E3 doit avoir achevé la construction ; E4 n'est pas un rattrapage fonctionnel. Corrections QA bornées dans le contrat, écart substantiel renvoyé à l'ensemble concerné sous arbitrage Morris. Les livraisons DEV et reviews intermédiaires ne remplacent pas cette qualification intégrée.

### 6.1 Couverture et non-régression

- Tests unitaires et intégration des E1–E3, SDK réel sur transport substitué, assertions aux frontières ; base PostgreSQL isolée, pas de mutation des données produit. Typecheck, build DEV, tests ciblés de non-régression et smoke runtime. Aucun test non exécuté déclaré PASS.
- Ajouter uniquement les tests indispensables absents : vraie simultanéité parent/enfant avec barrières déterministes ; rôles/refs ; compteurs/réserve ; cancellation/lease/crash ; synthèse et production ; chemins auxiliaires. Réutiliser les mécanismes de tests existants ; pas de parcours produit spécial armé pour réussir l'essai.
- Qualifier AC12 : pagination Git 64k versionnée, couverture D4 fidèle, correction de réconciliation préservée. E1 : qualifier et traiter réconciliation nominale, marqueur non écrit après conflits CAS et test réserve finalizationOnly à 1,99 M sans affaiblir les garanties ; E3 : persistance, fencing/heartbeat et continuité. E4 : rejouer ml4c-history-tools.pg.test.ts, ml5-c15-cognitive-work.pg.test.ts, ml5-c22-restitution-cas.pg.test.ts (NOT RUN) et régressions pertinentes. Reproduire les réserves sur baseline avant modification ; distinguer préexistant/régression. Autres réserves N05 et RECETTE ouvertes selon registre ; aucune clôture implicite.
- Matrice de conformité : AC01–AC12, niveau de preuve, commande/test, résultat, référence/artefact, réserves. Distinction DOCUMENTED, VALIDATED SPEC, IMPLEMENTED, COVERAGE VERIFIED, BEHAVIOR PROVEN et ADOPTED ; le dernier reste réservé à Morris.

### 6.2 Livraison technique et relecture indépendante

Avant toute écriture, le futur contrat SFIA v2.6 doit autoriser précisément la branche candidate, la base, les chemins et opérations Git. Profil Critical validé ; review FULL, handoff required / publish-in-cycle. Aucun push de main, PR, merge, suppression de branche, promotion, release, migration ou modification de RECETTE sans GO distinct. Préserver les données DEV et chemin de rollback vers le dernier candidat reçu. Respecter ENV-01 ; protéger RECETTE (divergence connue laissée ouverte). Pas d'appel LIVE facturable ni dispatch au-delà du mandat.

**Double publication systématique demandée par Morris pour chaque contrat Cursor de développement Next, dès E1 et à chaque cycle E1–E4 (pas seulement E4) :**

1. Code source complet du candidat DEV sur la branche autorisée, commit(s) borné(s), push fast-forward, vérification de SHA distant, diff exhaustif et relecture du contenu ; liens immuables commit, compare, arbre produit, web et src. Aucun code local non publié servi.
2. Review Pack FULL `.tmp-sfia-review/chatgpt-review.md` réinitialisé en début de cycle, mono-cycle, sources, Git truth, créations complètes, modifications en sections complètes/diff utile, preuves, tests, limites, verdict ; publication canonique `sfia/review-handoff/latest-chatgpt-review.md` sur `sfia/review-handoff`, commit mono-fichier, push FF, SHA parent/blob, vérification et relecture distante, retour branche initiale. Le code distant permet une revue indépendante complémentaire ; il ne remplace ni la complétude du handoff ni les preuves runtime. Utiliser le publisher canonique si disponible et applicable, selon le template courant.

À chaque cycle de développement, livrer en plus le runtime DEV opérationnel correspondant exactement au SHA candidat distant, port 3100, build identifié, PID, worktree, URL, heure, version technique, schéma, modes Nora LIVE/GitHub REAL/Cursor LIVE, config effective non secrète, racine workspace valide, santé, état de RECETTE avant/après, données et rollback. Aucun rebuild ou changement RECETTE. Si runtime indisponible, SHA discordant ou résultat intermédiaire dangereux, déclarer l'écart et maintenir/restaurer le dernier DEV utilisable (rollback global 7d4e83af) ; ne pas déclarer READY FOR REVIEW / checkpoint franchissable si la livraison exacte manque. Aucun appel LIVE de validation par Cursor sans GO distinct ; modes effectifs vérifiés sans dépense ni dispatch, smoke local non facturable. La publication du runtime signifie mise à disposition dans DEV isolé et publication de son source SHA et preuves dans Git ; elle ne signifie ni exposition réseau publique ni upload de secrets/builds/DB dans Git. Le code accessible permet à ChatGPT de vérifier aussi les fichiers pertinents inchangés ; aucune assimilation du rapport à une observation directe du runtime. Aucun changement de version officielle : NO RELEASE, 0.0.0-dev selon politique actuelle. Mettre à jour delivery-history sans réécrire les entrées historiques ; synchroniser uniquement les sections as-built concernées, sous autorisation explicite, pas de révision normative opportuniste.

### 6.3 Scénarios de réception naturelle Morris (après delivery, sous GO applicable)

| Scénario | Demande / action | Preuve recherchée |
|---|---|---|
| S1 — Direct | Question simple ou lecture d'un seul document | Nora traite efficacement sans délégation inutile |
| S2 — Parallèle | Analyse des écarts entre quatre à six documents internes et code Git pertinent ; demande naturelle sans nommer les outils | Nora choisit une mission, le spécialiste consulte plusieurs sources, Nora réalise ses propres lectures/raisonnements, au moins un nouveau tour parent avant fin enfant et chevauchement réel des émissions, récupération puis synthèse unique fidèle |
| S3 — Comparatif | Investigation équivalente mono-agent et parallèle, sources versions et périmètre comparables | Gain wall-clock observé, qualité/couverture non dégradée, usages et erreurs observés ; ne pas prétendre prouver une comparaison si sources/moyens diffèrent |
| S4 — Continuité/production | Suivi naturel demandant une proposition documentaire ou contrat sur les acquis | Continuité, sources pertinentes, contenu Nora consolidé, autorité préservée ; aucun dispatch ; parcours Oui/Non si inclus dans le contrôle de non-régression |

La réception LIVE / GitHub REAL nécessite une autorisation adaptée. Ne pas créer de fixture, modifier les contrats métier ou armer un projet pour forcer la délégation. Les scénarios doivent rester naturels ; les cas d'échec, concurrence, droits et annulations sont d'abord démontrés déterministement. Aucun coût chiffré, nombre de sources arbitraire ou gain en pourcentage imposé. L'analyse indépendante ChatGPT relit le code exact, les tests et le handoff ; elle ne prétend pas avoir directement observé le runtime local. Morris valide l'utilité et décide de la suite. Les preuves peuvent être qualifiées de partielles si le fournisseur ou le contexte ne permet pas de confirmer le résultat.

**Sortie E4 :** READY FOR MORRIS DEV RECEPTION / READY FOR REVIEW seulement si critères techniques et double publication remplis ; réserves explicitement qualifiées sinon. Pas de `N05 CLOSED`, `N06 GO`, `READY FOR MERGE`, `ADOPTED` ou `RELEASED` automatique. La décision de clôture et la capacité suivante appartiennent à Morris.

## 7. Matrice de suivi et preuves à renseigner au fil de la construction

Cette matrice est initialisée avant construction, **aucun PASS n'est revendiqué**. Renseigner les preuves à chaque checkpoint, puis consolider en E4, sur la base de preuves réellement obtenues, sans réécrire la préparation initiale ni multiplier les rapports.

| ID | Résultat à vérifier | Ensemble(s) | État initial | Preuve/condition de sortie |
|---|---|---|---|---|
| AC01 | Mono-agent simple | E2/E3/E4 | NOT RUN | Direct sans délégation inutile, réception S1 |
| AC02 | Délégation indépendante et raisonnement parent | E2/E4 | NOT RUN | Trace SDK déterministe et S2 LIVE distinct |
| AC03 | Admission simultanée et protections | E1/E4 | NOT RUN | Requêtes en chevauchement, limites et réserve |
| AC04 | Consultation et synthèse des deux analyses | E2/E3/E4 | NOT RUN | Sources exactes, récupération, restitution S2 |
| AC05 | Annulation/échec/abandon et fin contrôlée | E1/E2/E3 | NOT RUN | Pas de nouvelles émissions, settlement et état honnête |
| AC06 | Usages uniques et reprise sûre | E1/E3 | NOT RUN | Agrégats, idempotence, inconnus, CAS/crash |
| AC07 | Restriction scope/droits | E2/E3 | NOT RUN | Refus et absence d'effet enfant |
| AC08 | Travail unique et productions gouvernées | E3/E4 | NOT RUN | Checkpoint/fence, soumission avant/après, S4 |
| AC09 | Non-régression parcours partagés | E1/E3/E4 | NOT RUN | Suite ciblée, build, réceptions pertinentes |
| AC10 | Efficience démontrée | E4 | NOT RUN | Comparaison S3, qualité et latence |
| AC11 | Livraison exacte, revue et isolation | E1/E2/E3/E4 | NOT RUN | SHA distant, runtime DEV, FULL, retour arrière |
| AC12 | Lecture Git paginée et versionnée | E2/E3/E4 | NOT RUN | 64k, continuation, même SHA, couverture, droits et concurrence |

### 7.1 Registre de progression

| Ensemble | Statut conception | Statut réalisation | Preuves | Réserves | SHA / responsable |
|---|---|---|---|---|---|
| E1 | DOCUMENTED | NOT STARTED | NOT RUN | R1/R2/R4/R12/R13 à qualifier | À renseigner / Cursor |
| E2 | DOCUMENTED | NOT STARTED | NOT RUN | R3/R7/R9/R11 à qualifier | À renseigner / Cursor |
| E3 | DOCUMENTED | NOT STARTED | NOT RUN | R4/R5/R6/R8/R10/R12 à qualifier | À renseigner / Cursor |
| E4 | DOCUMENTED | NOT STARTED | NOT RUN | R9/R11/R14/R15 selon impact | À renseigner / Cursor + ChatGPT + Morris |

Pour chaque checkpoint, renseigner également SHA de base et candidat distant, lien compare/arbre, SHA/blob du handoff, runtime SHA/build/PID/port, preuves et résultat de revue ChatGPT, réserves, décision Morris et prochaine capacité. Aucun statut ni SHA fictif. Le dossier architecture §7 reste le registre source des risques pour C. Les identifiants de suivi ne sont pas des noms permanents de composants produit. Les modifications de code, tests et docs factuelles sont intégrées dans le même macro-lot. Si un ensemble ne peut sortir, identifier l'invariant non satisfait, la conséquence utilisateur, la dette/condition de sortie et le gate requis. Ne pas déclarer le lot complet en additionnant des PASS locaux qui ne prouvent pas le parcours de bout en bout.

### 7.2 Contrôles de périmètre et STOP

Le futur contrat établit l'allowlist à partir du blast radius du dossier, après le relevé local. Modifier les fichiers de cœur et uniquement les dépendances directes nécessaires ; toute nouvelle abstraction est justifiée par responsabilité durable et preuve de valeur. Aucun changement de doctrine, Roadmap, SEF, ancien Studio, method/prompts, configuration protégée ou secret. STOP si perte de contrôle des émissions, propriétaire révoqué, incertitude masquée, droits élargis, effet enfant, exigence de migration/worker/orchestrateur général, conflit Git, rupture d'isolation, perte de données ou incapacité à produire un runtime exact. Si l'obstacle rend C disproportionnée, préserver la délégation existante et proposer l'abandon/report à Morris. Le gain utilisateur est la justification de cette évolution, pas la seule existence d'une architecture parallèle.

## 8. Journal de pilotage

### 08/12/2026 — Préparation documentaire

Deux études ChatGPT réalisées sur 2e488ab0 puis 7d4e83af. La seconde a élargi l'analyse au périmètre technique impacté et identifié les consommateurs auxiliaires, lease/heartbeat, durabilité des usages, restrictions Git et production prématurée. Morris demande leur consolidation dans deux documents de construction pour éviter les allers-retours inutiles, avant réception du lot précédent et éventuel lancement de C. Le présent document prépare les quatre ensembles, pas une autorisation de construction. Aucune preuve d'implémentation C. Local NON OBSERVÉ. Le graphe inverse complet reste à compléter lors du preflight Cursor. Réserves de la revue conservées dans le dossier architecture.

### 08/12/2026 — Réception précédente et arbitrage Morris

Morris confirme le 08/12 les trois tests naturels de réception du candidat [7d4e83af](https://github.com/mcleland147/sfia-workspace/commit/7d4e83afb91c42eef13a8162c72d16ac29a07ce1) (investigation Git, documents internes dont une révision longue, Exécuter puis Non). Réception fonctionnelle ciblée avec réserves. [Handoff 92372e8a](https://github.com/mcleland147/sfia-workspace/blob/92372e8aeb906173850fbf1145356de9f97532e8/sfia-review-handoff/latest-chatgpt-review.md), blob 03888ee59fdde6dac0f5a8b8e74b3c7d6253d593, et diff distant vérifiés. Les résultats techniques restent rapportés par Cursor, pas réexécutés par ChatGPT ; aucune preuve de dispatch ni clôture globale N05.

Morris valide la solution C bornée : Nora + un seul spécialiste actif simultanément, missions successives possibles, Runners natifs Agents SDK indépendants dans le même tour, registre volatile, lecture seule et droits existants, consolidation par Nora seule, protection et persistance principale communes. Perte du résultat intermédiaire non consolidé au crash acceptée si acquis durables et consommations certaines/incertaines protégés. Pas de nouvelle DB, worker, orchestration générale, UI, mémoire, refonte D7/FinOps ni reprise autonome enfant. Approche A de confirmation inchangée ; pas de nouveau gate humain. STOP si complexité structurante non couverte.

Lecture Git IN C — E2 : défaut et maximum 64 000 caractères par lecture textuelle, demande plus petite respectée, offset/continuation explicites, longueur et couverture exactes, bornage sur volume partagé, SHA commit et blob distincts, continuation sur la même version vérifiée. Vérifier la capacité du service GitHub, préserver permissions et PDF/autres formats. Pas de hausse du budget global ni refonte Git. Tester court, >8k, >64k, dernière page, offset invalide, ref mobile/version, droits et concurrence E3 ; E4 vérifie le parcours réel.

E1 : qualifier et traiter réconciliation nominale, marqueur non écrit après conflits CAS et test réserve finalizationOnly à 1,99 M sans affaiblir les garanties ; E3 : persistance, fencing/heartbeat et continuité. E4 : rejouer ml4c-history-tools.pg.test.ts, ml5-c15-cognitive-work.pg.test.ts, ml5-c22-restitution-cas.pg.test.ts (NOT RUN) et régressions pertinentes. Reproduire les réserves sur baseline avant modification ; distinguer préexistant/régression. Autres réserves N05 et RECETTE ouvertes selon registre ; aucune clôture implicite.

Un macro-lot Critical, quatre ensembles intégrés : E1 socle concurrent, E2 délégation indépendante et lecture Git, E3 intégration Nora, E4 qualification intégrée (code distant, runtime DEV exact, Review Pack FULL et Handoff publié, revue indépendante et réception Morris). Avant code : revue critique des deux dossiers dans un nouveau chat, contrôle des dépendances inverses locales par Cursor dans le cycle, qualification SFIA v2.6 depuis Git, branche/HEAD/base et mandat explicite. Aucun prompt Cursor ni GO technique consommé ici ; construction NOT STARTED. Après réception C, arbitrage Morris de poursuite N06 sous réserve des autres préalables.


### 08/12/2026 — Arbitrage complémentaire : quatre cycles et double publication

Morris valide le découpage E1→E2→E3→E4 en quatre cycles Cursor Critical sous un macro-lot unique, avec contrôles d'exhaustivité, preuves cumulatives, relecture indépendante et GO par checkpoint. Il demande la consolidation documentaire directe sur Git et la préparation du seul contrat E1. Il confirme l'obligation de publier le code exact du runtime DEV et le Review Handoff à chaque cycle de développement, ainsi que la mise à disposition du runtime DEV correspondant ; la revue confronte le rapport au code, modifié ou non. La complétude du handoff reste obligatoire. La revue critique a identifié les conditions F01–F07 reprises aux §§1.2, 3–5 : admission atomique et récupération/abandon concurrents, production dans le même batch, faisabilité durable dès E1, autorisation/version immuable Git, budget payload JSON, oracle réserve et quatre décisions applicables. Pas de changement de cible architecturale, de SEF ni de SFIA v2.6 ; aucun GO E2–E4, PR, merge, RECETTE, LIVE/REAL facturable ou adoption par cette publication. Construction NOT STARTED. La transmission du contrat E1 matérialise le mandat borné ; les autres contrats seront établis après revue du SHA réel.
