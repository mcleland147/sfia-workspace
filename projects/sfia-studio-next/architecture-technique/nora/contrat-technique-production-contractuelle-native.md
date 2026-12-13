# SFIA Studio Next — Contrat technique de production contractuelle native Nora / Studio

## Lecture après enregistrement — 12/12/2026

La continuation qui suit la persistance utilise `list_project_contracts` et `read_project_contract` sur le projet du tour. Elle ne reçoit pas `submit_cursor_contract_production`. Le plafond de lecture reste 64 000 caractères. La préparation sait que le rapport SDK et le Review Handoff sont ajoutés par Studio.

## ÉTAT COURANT — 06/12/2026 — N05 reçu avec réserves, remédiation avant N06

**État de réalisation — 06/12/2026.** D7 natif : Nora choisit et produit le contenu via l'opération typée `submit_cursor_contract_production`, sans seconde intention globale ni investigation obligatoire. Studio admet durablement l'opération avant écriture, vérifie la propriété du tour et le fencing transactionnel, matérialise et versionne. V1 et V2 EquipLoans observées en DEV. READY et reprise d'attente sortent du parcours nominal ; Exécuter ouvre une confirmation Oui/Non. C5 et l'armement SDK de campagne retirés du chemin nominal ; préflight MCP bloquant retiré. Autorité du Pilote sur la version exacte, mandat, droits, restrictions opposables, STOP, idempotence et restitution restent. Aucun retour à une qualification cognitive obligatoire. Procura V1 : ouverture de la confirmation, refus tracé et nouvelle proposition après refus observés en RECETTE. Aucun dispatch réel prouvé ou demandé. Les états historiques READY/C5 et les rapports restent lisibles à leur SHA ; ne pas en faire des règles actuelles.

Preuves techniques bornées : [handoff natif](https://github.com/mcleland147/sfia-workspace/blob/b4ebe99d9a150e03859c52f1b5b955308c4de457/sfia-review-handoff/latest-chatgpt-review.md), 22 tests ciblés rapportés PASS, dont 9 natifs SDK/PG ; [handoff final](https://github.com/mcleland147/sfia-workspace/blob/12f60dfecd524195a1c3fdb95e4a897d44d9f0ea/sfia-review-handoff/latest-chatgpt-review.md), 19 tests de frontière rapportés PASS. L'architecture de référence reste inchangée. Le corps contractuel complet et la correspondance avec l'opération canonique doivent encore être vérifiés ; D4 demeure ouverte, pas de nouveau moteur de dépendances, aucun dispatch pour la lever. Les anciens critères READY de l'exit concernent la suppression du nominal, pas un nouveau service de qualification. **N05 ACCEPTED BY MORRIS WITH RESERVES — périmètre fonctionnel exercé ; traitement des réserves OPEN avant N06.** Morris confirme le passage de N05 et demande de consolider les travaux sur Git, puis de traiter les anomalies/réserves dans un nouveau chat avant de commencer N06. Ce n'est ni une clôture sans réserve, ni un GO technique de correction, ni un GO N06. N06–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[Rapport N05 — consolidation et registre de réserves](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

## Lecture paginée — 7 décembre 2026

Une page suivante de `read_project_contract` exige l'identifiant, la version et l'empreinte de la page ouverte. Une clé seule ne poursuit pas la lecture après l'apparition d'une version plus récente.

## Présentation — 7 décembre 2026

La visionneuse applique aux rubriques, aux listes et à l'instruction la typographie des quatre engagements. Les obligations canoniques et les empreintes ne changent pas. Une lecture annoncée complète inclut l'exécuteur. Une lecture trop longue se poursuit par fenêtres. Une version incompatible avec l'identifiant est refusée.

## Lecture contractuelle — 7 décembre 2026

Deux lectures natives, sans écriture : `list_project_contracts` et `read_project_contract`. Elles réutilisent `listTechnicalContracts` et `getTechnicalContract`, limitées au Pilote et au projet. `read_authorized_contract` reste la lecture D8 d'une tentative autorisée. La confirmation `unchanged_applicable` passe par la même résolution d'identité que la révision. Un id historique désigne la ligne logique ; la version courante est confirmée ; la version historique n'est pas écrasée. Les obligations canoniques ne changent pas. L'axe de restitution conversationnelle est différé par Morris.

## Correctif de rattachement — 7 décembre 2026

L'admission reste `submit_cursor_contract_production`. Lorsqu'il existe plusieurs contrats, Nora reçoit leurs titres, interventions, clés, ids et versions, sans le texte intégral de chacun. Un `contractId` appartenant au Pilote et au projet est traduit vers la `contractKey` de cette version. Studio ne choisit pas un contrat par le titre ni par l'écran affiché. Une clé inconnue, un contrat d'un autre projet, ou un id et une clé incompatibles refusent l'écriture. L'appel capture les arguments et n'écrit pas la version ; l'écriture reste après le contrôle de propriété. Les obligations communes et les empreintes historiques ne sont pas recalculées.

## Socle — 7 décembre 2026

L'admission reste l'appel `submit_cursor_contract_production`. Le corps distingue l'instruction de Nora, les repères Studio, les six volets, les obligations communes et les métadonnées de lancement. `projectIntegralContract` compose le contrat. `projectCursorTransmission` ajoute le lancement sans modifier la mission. Les empreintes du corps, de l'instruction et de la transmission restent distinctes. Les conditions STOP ne portent plus la chaîne interne « claim fence invalid » ; le fencing transactionnel est inchangé. `read_project_document_revision` joint les enregistrements `documentPublicationRefs` du document, avec la branche de publication enregistrée et sans affirmer l'accès courant. Les sources observées du tour sont reprises dans le contrat natif. `realizationSources` est un tableau du corps, distinct d'une restriction opposable. R24 n'est pas close.


| Champ | Valeur |
|---|---|
| Version / date | v0.1 — 2026-12-06 (Europe/Paris) |
| Autorité | Morris |
| Statut | **ORIENTATION VALIDATED BY MORRIS — CONTRAT TECHNIQUE DOCUMENTED, À RELIRE AVANT GO BUILD** |
| Arbitrage | Option B de la revue d'architecture : production typée par capacité, indépendante des enrichissements sans dépendance ; pas de spécialiste contractuel |
| Périmètre | R5 / ML5 / N05 — convergence de la production du contrat d'exécution |
| Main observée | `48314eb3f66ce4df7d1b7736196da12d78991cce` |
| Candidat audité, non mergé | `719bd84415896bbb899908f667881d15213b09f2` — `fix/next-contract-readiness-continuity` |
| Handoff de référence | [ba2623c8](https://github.com/mcleland147/sfia-workspace/blob/ba2623c8fdeaba961b979943547cb64fb9a1f969/sfia-review-handoff/latest-chatgpt-review.md) |
| Mandat | Morris valide l'orientation et demande sa formalisation directement dans Git ; contribution D2 bornée à ce document, branche documentaire dédiée, aucune construction |
| Statuts | R5 IN PROGRESS ; ML5 OPEN ; N05 BLOCKED ; N06 NOT AUTHORIZED / NOT RUN ; N07–N08 NOT RUN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED |

## 1. Finalité et portée du contrat

Studio remplace le transfert manuel du prompt ChatGPT vers Cursor. Le Pilote dialogue avec Nora, obtient un contrat consultable, l'examine librement, demande éventuellement des corrections dans le chat puis choisit Exécuter et confirme. Studio transmet le contrat exact sous mandat ; Cursor réalise ; les résultats et preuves sont restitués.

L'inspection n'est ni un état, ni un événement d'autorité, ni un workflow. La qualité intellectuelle du contrat relève de Nora et de l'appréciation du Pilote. Studio ne certifie pas la suffisance de son raisonnement. Studio assure la forme canonique, les identités, les droits, la persistance, la version, l'intégrité, les conditions techniques opposables et les résultats des opérations.

**IN :** frontière Nora/D7, contexte contractuel propriétaire, production typée unique, admission et durabilité, matérialisation, révision, restitution, suppression des couplages hérités, contrôles d'engagement, compatibilité, documentation et preuves intégrées.

**OUT :** spécialiste rédacteur, nouveau moteur cognitif, catalogue d'agents par domaine, refonte générale D2–D6/D8/D9, nouvel orchestrateur, changement SDK ou modèle/budget arbitraire, nouveau modèle de persistance, migrations non arbitrées, reset/backfill, refonte générale UX, publication métier réelle, dispatch Cursor REAL, RECETTE, release ou adoption. La délégation de lecture existante reste inchangée.

Ce contrat fixe la cible fonctionnelle et les invariants techniques à réaliser. Les noms d'API, la granularité transactionnelle exacte et les adaptations SDK restent des choix d'implémentation à démontrer. Il ne constitue pas un prompt Cursor SFIA v2.6, ni un GO de construction. Les clauses incompatibles des contrats antérieurs sont identifiées en §12 pour synchronisation au même delivery, sans réécriture rétroactive des preuves.

## 2. Sources, constat et limites

Référentiel Next :
- [SEF v0.2](../../governance/SEF.md), notamment SEF-01/03/05/06/07/09 et §10 ; [Roadmap](../../governance/roadmap.md) ; [nommage](../../governance/product-naming-conventions.md).
- [Vision fondatrice](../../cadrage/vision-cible/README.md) : dialogue, mission, GO humain, exécution et restitution. Les trois PNG sont référencés mais leur relecture binaire n'a pas abouti lors de la revue ; ne pas en inférer de détails visuels.
- [SEM-01–08](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md), [conduite native et délégation](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [exclusivité cognitive](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md).
- [Contrat SEM technique](contrat-technique-qualification-semantique-mobilisation-gouvernee.md), [neutralité linguistique](cartographie-et-contrat-neutralite-linguistique-studio.md), [conducteur](../conducteur-cognitif-et-production-nora.md), [conception ML5](../../conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md), [acceptation ML5](../../validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md).
- [ENV-01](../../governance/environnements-recette-et-promotions.md), [versioning](../../governance/product-versioning.md).
- Sources techniques au SHA candidat : [adaptateur Nora](../../web/src/domains/conversation/nora-adapter.ts), [qualification](../../web/src/domains/conversation/semantic-qualification.ts), [outil de production](../../web/src/domains/conversation/cursor-contract-production-tool.ts), [conduite](../../web/src/domains/conversation/run-nora-cognitive-turn.ts), [service D3](../../web/src/domains/conversation/service.ts), [bridge](../../web/src/domains/conversation/nora-contract-bridge.ts), [préparation D7](../../web/src/domains/execution/nora-contract-prepare.ts), [versionnement](../../web/src/domains/execution/realization-continuity.ts), [applicabilité](../../web/src/domains/execution/mandate-applicability.ts). Ces liens relatifs pointent vers le code de la base documentaire ; les constats sont attachés à `719bd844`, pas à une future révision.
- [Checkpoint documentaire antérieur b6e5cbd0](https://github.com/mcleland147/sfia-workspace/tree/b6e5cbd0cf23ab13e6c8cda4919a0fcc84339e00/projects/sfia-studio-next) : lignée distincte, réconciliation par contenu au delivery, pas de merge/cherry-pick automatique.

### 2.1 Constats

Procura a déjà produit un DRAFT consultable, avec réserves. Cette preuve historique ne qualifie pas toute variation naturelle ni le candidat actuel. EquipLoans alterne entre rejet structuré global et refus de matérialisation. Le tour `tcmd_223f4ddb` a été rejeté sur `remainingWorkItems.1.status` (preuve serveur rapportée, valeur brute inconnue). Le tour `tcmd_e5753999` était QUALIFIED mais demandait revise sans contrat enregistré ; le candidat actuel traite ce cas sans convertir une référence explicite erronée en nouvelle mission. Dernier essai naturel sur 719bd844 : UNKNOWN, instruction amorcée de 916 caractères, sortie structurée non conforme, pas de matérialisation démontrée. Champ exact, état DB et traces du dernier tour NON OBSERVÉS directement.

La comparaison avec c37b3026 montre des blobs identiques pour l'adaptateur Nora, le conducteur et le service de préparation D7. Le retrait de READY en aval n'a donc pas suffi à supprimer les couplages amont.

| Constat statique | Conséquence / qualification |
|---|---|
| Outil D7 capturant seulement le contenu, intention D7 répétée dans le résultat global obligatoire | Une erreur indépendante peut empêcher l'admission de la production |
| Instruction/critères/identités/opération présents dans plusieurs représentations | Risque de divergence ou de reprise de données anciennes |
| Investigation durable obligatoire dans nora-contract-prepare | Blocage artificiel du cas simple ; diagnostics de suffisance historiques |
| Composition du corps à partir des acquis d'investigation dans le bridge | Risque d'incorporation non sélectionnée pour la mission |
| Contexte conversationnel borné, lecture D8 du contrat attachée à une tentative | La vérité de l'objet courant doit être accessible avant réalisation |
| Bridge appelé avant stash durable commun et contrôle de propriété ultérieur dans service.ts | Frontière de mutation D7 à aligner sur le fencing existant ; aucun effet illégitime démontré |
| Conduction intégrée D4-connaissance/D5/D6 distincte du chemin D7 | Risque d'ordre pour une préparation dépendante d'une décision du même tour |
| READY, confirmations et readiness encore présents dans des chemins historiques | Dette à retirer après inventaire des consommateurs |
| Restrictions et mandat Git non uniformément reflétés UI/serveur ; contrôle des sources consultées retiré | À distinguer des dépendances explicitement opposables avant effet REAL |
| R12 : projection propriétaire durable, mais prose contradictoire possible | Résultat applicatif doit primer et être intelligible |
| R14 : verrou commun favorable, résolution de première création en amont et couverture concurrente partielle | Prouver les invariants de la cible, pas la reprise READY supprimée |
| R23 : collection entière invalide omise, conservation des acquis mais défaut parfois silencieux | Distinguer absence, vide et invalidité sans inventer d'information |

Sources particulièrement utiles : service.ts autour des lignes 2043–2225, 2345–2424 et 5838–5890 ; nora-adapter.ts autour de 1456–1474 et de la gestion d'erreur 1985 ; semantic-qualification.ts autour de 1046–1140 ; realization-continuity.ts autour de 684–760. Relever les lignes exactes à la base de construction.

## 3. Modèle de responsabilité

| Acteur / domaine | Possède | Ne possède pas |
|---|---|---|
| Pilote | Besoin, arbitrage, inspection libre, demande de modification, confirmation exacte d'exécution | Qualification READY, saisie des états internes |
| Nora / D3 | Compréhension, choix des capacités, investigation facultative, contenu de la mission, sélection des sources et dépendances, qualification sémantique et restitution | Identité serveur, preuve d'une mutation, permission, HumanDecision d'exécution |
| Studio / D3 technique | Session, tour authentifié, contexte propriétaire, ressources, admission et corrélation des opérations | Interprétation du langage naturel, suffisance intellectuelle, certification du raisonnement |
| Studio / D7 | Structuration et stockage canoniques, résolution d'objet, version, empreinte, restrictions, résultat propriétaire, préparation de tentative, transmission sous autorité | Choix métier du périmètre, réécriture du fond, attribution d'un GO implicite |
| D6 et domaines propriétaires | Décisions humaines, restrictions et faits opposables selon leurs contrats | Autorité déduite d'une déclaration du modèle |
| Cursor | Réalisation sous contrat exact, STOP, rapport et preuves | Extension autonome des permissions |
| D8/D9 | Disponibilité, provenance et intégrité des preuves, Git selon mandat | Acceptation humaine ou preuve inventée |

Aucun nouvel agent spécialisé n'est requis. Nora utilise directement la capacité contractuelle. Une seule autorité cognitive n'implique pas une enveloppe de sortie monolithique. Une seule interface contractuelle n'implique pas un moteur générique d'effets.

## 4. Parcours cible et frontière technique

```mermaid
flowchart TD
 P[Pilote : demande naturelle] --> N[Nora : conduite native et investigation si utile]
 N --> O[Opération typée de préparation D7]
 O --> A[Admission structurelle et provenance durables]
 A --> D[D7 : résolution et matérialisation sous verrou]
 D --> R[Résultat propriétaire : contrat ou refus]
 R --> U[Pilote : consultation libre]
 U -->|Correction| N
 U -->|Exécuter| H[Confirmation humaine exacte]
 H -->|Annuler| U
 H -->|Confirmer| S[Studio : contrôles au point d'effet]
 S --> C[Cursor]
 C --> E[Dossier de réalisation et preuves]
 E --> N
```

La qualification de préparation est une opération typée issue de Nora, corrélée au tour authentifié. Elle ne requiert pas une seconde intention globale redondante. La sortie conversationnelle et les enrichissements cognitifs demeurent utiles mais ne constituent pas une deuxième autorité pour D7.

La capture technique d'une production n'est pas son enregistrement. L'opération canonique doit être identifiée, validée et durablement corrélée avant mutation propriétaire. Le résultat réel doit être distinct de la prose et survivre au rechargement.

### 4.1 Modalité d'intégration privilégiée

Réutiliser le tool de production D7 et les services propriétaires existants. Le tool fournit une **commande typée de préparation**, pas seulement un texte. Son invocation admise est l'expression sémantique de la préparation ; ne pas exiger que Nora la répète dans l'enveloppe finale. Le tool D3 ne possède ni accès brut à la base métier, ni pouvoir de dispatch ou d'autorisation.

Cible minimale à instruire : capture/validation de l'opération et de sa provenance dans le mécanisme de commande existant, puis conduite propriétaire après admission, sans condition de succès de l'enveloppe conversationnelle indépendante. La préparation D7 doit être traitée après vérification des dépendances et de la propriété du tour. Ne pas déplacer une mutation avant le fencing sous prétexte d'utiliser les tools natifs.

Le retour D7 doit être exploitable par Nora lorsque la conduite le permet et par l'interface dans tous les cas établis. La solution par défaut ne doit pas introduire un second appel cognitif obligatoire pour reformuler le résultat. Si un retour propriétaire durant le même Runner est démontré nécessaire, une invocation du propriétaire via adaptateur gardé (pas de mutation brute dans le tool) peut être instruite ; **le changement de temporalité de mutation par rapport à SEM §3.4 reste à soumettre à Morris avant implémentation s'il excède la capture non mutative actuelle**.

Vérifier avec les packages verrouillés dans le candidat : @openai/agents, agents-core et agents-openai 0.21.0 ; Zod 4.6.7. Les versions installées, wire, streaming, traitement SDK de finalOutput et arrêt doivent être contrôlés. Ni upgrade ni preprocess incompatible ajouté par inertie. Aucun appel LIVE requis pour la revue documentaire.

## 5. Contrat logique de production canonique

Les noms suivants sont sémantiques, non une nouvelle API publique. Réutiliser les champs et types existants plutôt que créer une enveloppe parallèle.

| Donnée | Règle |
|---|---|
| Capacité / action | Préparer un contrat complet ou actualiser une mission identifiée ; distinguer discussion/consultation sans mutation |
| Identité de mission | Référence existante sélectionnée par Nora si nécessaire ; résoudre et vérifier côté propriétaire ; aucune référence inventée |
| Contenu | Instruction intégrale, titre/objectif, périmètre et exclusions pertinents, résultat attendu, critères d'acceptation et preuves adaptés à la mission |
| Contraintes | Risques, STOP, limites de réversibilité et besoins de capacités/permissions lorsque pertinents ; demande de permission ≠ permission accordée |
| Git | Besoin et effet structurés, cible/ref/branche/portée selon applicabilité ; distinguer dépôt métier et destination des preuves |
| Sources | Références effectivement utilisées, version/empreinte si disponible ; sélection par Nora pour la mission, pas copie de tout l'historique |
| Dépendances | Seulement les préconditions réellement nécessaires à la production ou à l'effet ; référence et nature explicites, vérification propriétaire |
| Provenance | Session/pilotId, projectId, preparationId, message USER, turnCommandId, ownerToken, identifiant d'opération et corrélation fournisseur définis/contrôlés par Studio |
| Résultat | Créé, révisé, inchangé, refusé, incertain ; ID/version/empreinte si établis et motif technique sinon |

Un contrat peut être consultable sans toutes les réponses intellectuelles. Nora peut le présenter avec ses limites, ou demander une clarification. Une restriction technique non levée, une cible non autorisée ou une condition matériellement indispensable non établie ne devient pas exécutable par simple présence d'un contrat.

L'instruction et ses critères doivent être complets au sens structurel et transportés sans troncature. Pas de valeur métier inventée pour satisfaire un schéma. Les règles de complétude doivent porter sur l'objet transmis, non la certification de la cognition. Les métadonnées facultatives n'imposent pas de champs factices.

Nora est propriétaire du fond. Studio peut produire la représentation canonique et les obligations techniques uniformes de restitution et sécurité, clairement identifiables. Ne pas ajouter automatiquement les anciennes questions, sources, risques ou contradictions dans l'instruction Cursor sans sélection par Nora. Les restrictions applicatives authentiques restent indépendamment opposables ; elles ne sont pas supprimées du fait de leur omission dans le texte.

## 6. Contexte, continuité et versionnement

Avant génération, fournir un repère compact de vérité propriétaire : absence/présence d'un contrat, identité/version applicable et état de réalisation si connu, dernier résultat de préparation. Accès scoped au contenu intégral de l'objet désigné en lecture selon besoin, sans tentative D8 obligatoire. Réutiliser les services de lecture existants lorsque possible ; pas de dump de tous les contrats dans le prompt. L'historique de Nora n'est pas une preuve d'existence.

| Situation réelle | Traitement |
|---|---|
| Demande simple, aucun contrat | Créer V1 sans investigation artificielle |
| Reprise d'une préparation jamais matérialisée | Créer V1 de la mission concernée ; ne pas inventer une référence |
| Référence explicite inconnue, étrangère ou ambiguë | Refus ou clarification ; ne pas créer un objet parasite |
| Contrat courant non exécuté, contenu modifié | Nouvelle version du même contrat |
| Contrat courant, contenu canonique inchangé | Retour de l'objet existant ; pas de version ni confirmation artificielle |
| Nouvelle mission explicite | Nouvelle identité selon les règles de continuité existantes |
| Correctif après réalisation | Nouvelle mission corrective avec filiation ; ne pas écraser le réalisé |
| Réalisation incertaine/en cours | Préserver STOP, réconciliation, non-duplication et protections de continuité |

La résolution et l'écriture doivent être protégées par le verrou de réalisation commun ou une garantie existante équivalente. Vérifier la version applicable au point de mutation. Le rejeu d'une même opération retrouve son résultat ; une concurrence entre premières créations d'une même mission ne génère pas deux objets. Deux missions réellement distinctes restent distinguables. Aucun rapprochement linguistique des clés.

Le cycle cognitif n'est pas le cycle contractuel. Une conversation ultérieure, une autre investigation, un budget épuisé ou une révision cognitive ne retire pas un contrat inchangé et toujours applicable. La provenance cognitive peut être conservée sans constituer un verrou d'exécution. Pas de confirmation de contenu inchangé imposée à chaque tour.

Les contrats, décisions, tentatives et preuves historiques sont conservés sans réécriture. La compatibilité physique des anciens statuts peut subsister si nécessaire à la lecture ; elle ne doit pas rétablir READY comme étape obligatoire. Pas de promotion automatique des anciens DRAFT/NEEDS_REVISION/READY ni héritage d'autorisation.

## 7. Admission, indépendance et reprise

### 7.1 Invariants au point de mutation

1. Tour authentifié et opération issue de Nora, capacité exposée/admissible dans le scope.
2. Schéma de l'opération valide ; provenance et identifiant serveur stables ; aucune autorité déduite de prose.
3. Qualification canonique conservée durablement avant effet, avec propriété du tour toujours applicable ; contrôle fencing/CAS transactionnel ou équivalent démontré dans le propriétaire.
4. Objet, version, permissions et dépendances vérifiés ; restriction explicite non contournée.
5. Écriture propriétaire idempotente et résultat réel corrélé à la commande. Relecture/reconstitution du résultat possible après interruption.

Réutiliser le command journal, les mécanismes de propriété et le verrou de réalisation existants. Ne pas ajouter une seconde base de commandes, une file générale ni un nouveau workflow.

### 7.2 Indépendance des productions

| Situation | Attendu |
|---|---|
| Opération D7 valide, enrichissement éditorial indépendant invalide | Préserver l'opération admise et son résultat ; signaler la limite séparément |
| Opération D7 invalide | Aucun contrat sur cette production ; raison identifiable |
| Intention de préparer ambiguë, commande non établie ou portée contradictoire | Refus/clarification ; aucune mutation par repli lexical |
| Dépendance non satisfaite, invalide ou incertaine | Pas d'effet dépendant ; conserver le résultat des opérations indépendantes légitimes |
| Sortie finale UNKNOWN, commande D7 déjà admise et résultat durable établi | Retrouver et restituer l'effet exact ; ne jamais le rejouer automatiquement |
| Sortie finale UNKNOWN, opération seulement captée mais non admise | Ne pas transformer la capture en succès ; admettre seulement si le contrat indépendant complet, la provenance, la propriété et toutes les préconditions sont établis selon la procédure retenue ; sinon aucune mutation, résultat incertain/limité |
| Perte de propriété du tour | Aucune nouvelle mutation tardive ; réconcilier ce qui est déjà établi |

Une non-conformité globale n'est pas une autorisation générale d'exécuter des fragments. Inversement, elle ne doit pas effacer un résultat propriétaire déjà établi. Ne pas isoler silencieusement une information déterminante : distinguer collection absente, explicitement vide, non conforme. Préserver les acquis et rendre la limite observable. Pas de réparation inventant un statut ou une réponse, ni de retry systématique.

### 7.3 Dépendances entre domaines

Une préparation peut dépendre d'une décision D6, d'un résultat D4 ou d'un autre objet. Nora exprime la dépendance ; le propriétaire vérifie son résultat établi, et non son intention. Si une demande combine enregistrement de décision et préparation, ne pas matérialiser le contrat sur la décision seulement proposée. Réutiliser les protections de conduction intégrée existantes là où leur scope convient ; ne pas généraliser à un nouveau moteur de workflow. Une dépendance cyclique, inconnue ou non résolue ne doit pas être réputée satisfaite. Une production indépendante n'attend pas artificiellement des actes sans rapport.

Si les types actuels ne permettent pas cette admission/durabilité sans modification structurante de persistance ou d'autorité, présenter le delta minimal et STOP avant ce changement.

## 8. Engagement humain et transmission

Le parcours utilisateur nominal : contrat → Exécuter → pop-up Confirmer/Annuler. Aucun bouton READY, reprise d'attente, approbation intermédiaire, attestation de lecture ou saisie de diagnostic. Une tentative technique peut être réservée en interne lorsque nécessaire à la confirmation/idempotence, sans nouvel acte utilisateur.

Avant autorisation et au point d'effet, Studio contrôle avec les propriétaires existants :
- session et propriété, version courante, empreinte recalculée, intervention applicable, instruction intégrale ;
- décision humaine indépendante sur l'identité/version/empreinte et la portée exactes du contrat ; une ancienne autorisation ne s'applique pas à une nouvelle version ;
- droits, workspace, mandat Git, opérations autorisées, restrictions et conditions matériellement opposables, obligations de restitution ;
- concurrence, idempotence, annulation, STOP, tentative existante et états incertains.

L'interface projette les raisons réelles du propriétaire ; elle n'est jamais l'unique garde de sécurité. Examiner notamment les écarts determinantUnknown, complétude structurelle et restitution Git. Les contrôles techniques au point d'effet doivent être communs et cohérents ; une relecture transactionnelle nécessaire n'est pas une qualification cognitive supplémentaire.

### 8.1 Dépendances documentaires et Git

Une source simplement consultée n'est pas une dépendance d'exécution. Aucune surveillance ou relecture systématique de toutes les sources. Nora sélectionne les références pertinentes dans le contrat. Une dépendance effectivement opposable doit être explicitement identifiable, contrôlée au point d'effet, avec identité/version applicable et motif de refus. Une décision humaine ou une restriction active n'est pas une simple citation documentaire.

Le code actuel ne contient pas de liste dédiée de dépendances documentaires opposables dans le corps du contrat. Chercher d'abord une représentation existante permettant de conserver l'autorité sans duplication. **Réserve D4 ouverte** : si une nouvelle représentation persistée, une sémantique de supersession ou une modification d'autorité est nécessaire, arbitrage Morris avant implémentation concernée ; aucune exécution REAL tant que la protection applicable n'est pas établie. Ne pas inventer de dépendance ni considérer toute source comme bloquante.

Distinguer mandat de mutation métier, lecture et publication du rapport/preuves ; une mission de diagnostic ne reçoit pas automatiquement des droits de modification du code métier.

## 9. Restitution

Le résultat de préparation durable (projection contractPreparation ou mécanisme existant équivalent) constitue la vérité applicative. Afficher l'objet consultable avec ID/version ou le motif exact de non-enregistrement. Une exception ne doit pas être seulement visible dans l'activité technique. Une réponse cognitive peut décrire une mission sans affirmer un enregistrement avant résultat établi. En cas de divergence, le résultat propriétaire prime clairement ; ne pas analyser ou réécrire linguistiquement la prose. Pas de deuxième génération systématique de restitution.

Après reload, timeout ou perte d'ACK, retrouver le résultat du propriétaire via la corrélation stable. Ne pas créer un deuxième contrat pour réparer une réponse perdue. Préserver l'affichage des limites et des résultats partiels, distincts des effets.

Après exécution, conserver la restitution triple existante : rapport SDK original, review handoff, productions Git vérifiables. Studio établit disponibilité/provenance/intégrité ; Nora analyse et recommande ; Pilote décide. Pas de refonte D8/D9 sous ce contrat.

## 10. Transformation et exit

| Frontière actuelle | Transformation attendue | Exit / preuve |
|---|---|---|
| Tool de capture + intention D7 + contenu répété | Opération de préparation canonique par capacité | Un seul chemin actif, pas de fallback D7 par prose ou ancien payload |
| Qualification globale | Sortie conversationnelle et cognition conservées ; D7 découplé des enrichissements indépendants | Cas rejet indépendant / D7 valide testé ; autres capacités inchangées ou non-régression prouvée |
| Investigation obligatoire / préparation | Investigation selon besoin ; retirer dépendance artificielle, sauvegarde redondante, reconstruction cognitive du corps | Cas simple sans investigation préalable et cas EquipLoans |
| Opérations et clés multiples | Réduire les représentations redondantes ; résolution propriétaire explicite | Création V1, révision, inchangé, mauvais référent, concurrence |
| Contexte | Vérité contractuelle accessible dans le scope ordinaire | Nora sait consulter et corriger la version exacte, ne présume pas l'existence |
| Bridge avant admission commune | Admission durable et fencing avant mutation | Tests de perte d'ownership, rejeu, ACK perdu et corrélation |
| READY/attente/confirmation historique | Retirer services, branches, instructions, helpers et tests sans responsabilité restante | Inventaire des consommateurs, aucune route/bouton/gate équivalent |
| Diagnostics UI | Distinguer réserves cognitives et blocage technique | Concordance propriétaire/UI |
| Autorisation et effet | Préserver contrôles exacts et harmoniser protections | Version/empreinte, mandat, restrictions, double clic, annulation |
| R12/R14/R23 et D4 | Traiter dans la cible, pas renforcer les mécanismes supprimés | Résultats/proofs ciblés, réserves avec exit |

Points d'entrée du futur scope : conversation/{nora-adapter,semantic-qualification,cursor-contract-production-tool,run-nora-cognitive-turn,nora-contract-bridge,service,turn-command,durable-qualification,qualified-effect-conduction,realization-continuity-context}, execution/{nora-contract-prepare,technical-contract,realization-continuity,mandate-applicability,contract-execution-admission,cursor-attempt-service,cursor-authority,cursor-claim,restitution-obligations,technical-contract-fingerprint}, routes et UI Travail/Exécution, types et tests directement concernés. Les extensions sont justifiées par les consommateurs et le blast radius, pas autorisées globalement par cette liste.

Ne pas supprimer par nom : distinguer responsabilité conservée et mécanisme obsolète. La compatibilité de lecture historique doit être justifiée, sans double chemin d'écriture. Pas de nouvel orchestrateur, second classificateur, flags ou stubs permanents, catalogue systématique, abstraction gratuite. Nommage par responsabilité produit. Le delta minimal et le retrait effectif sont des critères de revue.

## 11. Contrat d'acceptation et qualification

| Oracle | Preuve minimale attendue |
|---|---|
| P1 — Demande simple | Parcours réel de la production au contrat V1 consultable, sans investigation artificielle |
| P2 — EquipLoans existant | Continuité, exclusions et contradictions conservées ; contrat effectivement enregistré si préparation qualifiée, ou refus cognitif légitime et intelligible ; aucun arbitrage RM-03 inventé |
| P3 — Révision et consultation | Correction naturelle, même identité/nouvelle version applicable ; lecture seule sans mutation ; inchangé sans version parasite |
| P4 — Isolation | Échec d'un enrichissement indépendant n'efface pas un résultat admis ; échec dépendant bloque seulement ce qui en dépend |
| P5 — Autorité | Discussion seule ne crée rien ; négation/non-exécution respectée ; confirmation requise ; version étrangère/ancienne, empreinte et droits incorrects refusés |
| P6 — Durabilité | Stale owner, interruption, rejeu et concurrence ; pas de doublon, résultat établi récupérable et projection fidèle |
| P7 — UX | Contrat consultable et action Exécuter sans READY ; pop-up annulable ; raisons techniques cohérentes |
| P8 — Transmission | Sous adaptateur isolé, confirmation sur version/empreinte exactes, changement concurrent refusé avant effet, zéro dispatch réel sans GO |
| P9 — Non-régression | Capacités D4/D5/D6 et D8/D9 réellement affectées ; dépendances inter-domaines, restrictions et isolation ; données historiques préservées |

Vérifier le dernier tour fautif en lecture seule avant construction, sans reproduire une sortie brute absente. Faire un test intégrateur du flux conversationnel jusqu'à la persistance et la projection, pas seulement un appel direct au bridge. SDK réel avec transport substitué, intégration PostgreSQL, concurrence et navigateur sont des niveaux distincts. Limiter la campagne naturelle DEV à des scénarios représentatifs selon le GO : demande simple, reprise EquipLoans, révision ; observer les résultats avant de durcir davantage. Aucun scénario artificiel ne remplace EquipLoans. Ne pas confondre preuve déterministe, BROWSER et LIVE/REAL. Aucun lancement Cursor réel avant N06 autorisé distinctement.

N05 non reçu tant que le parcours naturel, les réserves d'autorité applicables et le gate de qualification approprié ne sont pas soldés par Morris. N06 reste distinct. R6 et ADOPTED ne sont pas déduits.

## 12. Articulation normative et décisions

Orientation validée par Morris le 06/12 : simplifier le parcours, retenir l'option B de production contractuelle typée indépendante, exclure l'agent rédacteur spécialisé, formaliser avant construction. SEM-01–08, exclusivité cognitive, gouvernance proportionnée et autorités D6/D7/D9 restent invariants.

Pour D7-préparation uniquement, la cible précise le contrat SEM technique §3.1–3.4 et §4.1 : l'opération typée canonique remplace l'obligation de redoubler sa qualification dans la sortie finale ; l'indépendance n'autorise aucun effet sensible autonome. La qualification durable **avant mutation**, le fencing et les dépendances restent opposables. Pas de changement automatique pour les autres capacités. Le tool non mutatif demeure la frontière de capture de référence tant qu'une autre temporalité d'admission n'a pas été démontrée et, si nécessaire, arbitrée.

À synchroniser lors du delivery, au titre de SEM-07 et SEF-09 : contrat SEM, conducteur et instructions Nora, conception fonctionnelle, architecture ML5, contrat d'acceptation, Roadmap, rapport N05, dossier/registre et delivery-history. Conserver les clauses historiques comme historiques ou les remplacer explicitement lorsqu'elles sont incompatibles ; aucun contrat parallèle permanent. Ne pas revendiquer VALIDATED SPEC pour les choix techniques non encore relus. Ce document est la cible proposée, non l'as-built.

| Point restant | Gate |
|---|---|
| Forme exacte de l'opération, schéma SDK et admission indépendante | Démonstration sur versions verrouillées ; revue du contrat avant GO build |
| Durabilité et temporalité de traitement D7 | Réutilisation des commandes existantes ; STOP si pivot, mutation tool non couverte ou nouvelle persistance indispensable |
| Dépendances documentaires opposables, mandat Git et complétude d'exécution | Arbitrage minimal si changement de contrat structurant ; protections établies avant REAL |
| Historique READY et données existantes | Compatibilité sans backfill/migration ; si impossible, GO spécifique |
| Qualification naturelle et réception | GO séparés ; ne pas déduire d'un test technique |

## 13. Plan de construction et gouvernance

Un seul macro-lot de convergence D7 : diagnostic et cartographie → interface canonique/admission → matérialisation et restitution → retrait des anciens mécanismes → harmonisation de l'engagement → tests intégrateurs et documentation → candidat DEV publié et review handoff FULL → revue ChatGPT → QA Morris. Pas de delivery successif champ par champ. Une frontière non résolue exige un STOP ciblé, pas une architecture de contournement.

SFIA v2.6 externe : lire le routage et le template canonique à la base réelle avant prompt ; cycle/profil à qualifier alors (Critical attendu compte tenu du blast radius), pas de nouveau template. Le prochain mandat technique doit inclure allowlist, GO Git borné, sécurité, preuves, gates et exit. Double publication : code exact du candidat DEV à SHA immuable sur branche autorisée, et review handoff canonique avec diff exploitable, résultats et réserves ; vérification distante des deux. Aucun secret, dump, payload privé, build .next ou donnée métier publié.

ENV-01 : N/A pour la présente contribution sans environnement modifié. Au build, DEV 3100 isolé, tests PostgreSQL sur base de test, RECETTE 3200 protégée (c37b3026 / Procura DRAFT historique selon Cursor). Dernier DEV rapporté 719bd844 / SNXz3d1dxD9imqVqUq-EH ; rollback immédiat vers fba48593 indisponible, seul artefact 6ed8f3be rapporté conservé ; préserver un rollback vérifié du prochain candidat. Identités locales, DB et processus NON OBSERVÉS. Aucun appel fournisseur, exécution, promotion ou changement de données par ce mandat.

Publication documentaire : branche dédiée docs/next-native-contract-production, base exacte 719bd844, un fichier Markdown nouveau, aucun changement main/branche technique/handoff/code/CI. Pas de PR ni merge. Le futur mandat devra intégrer cette source documentaire de manière explicite et bornée, vérifier le delta doc-only et requalifier la base ; ne pas merger des branches documentaires par inertie.

**Critère final :** Nora produit le contrat demandé ; Studio structure et enregistre l'objet avec un résultat fiable ; le Pilote peut l'examiner, le faire évoluer et décider de son exécution. La simplification ne se mesure pas au nombre de contrôles ajoutés ou de lignes supprimées, mais à l'absence de responsabilités redondantes, à la robustesse de ce parcours et à la préservation des garanties d'autorité.
