# SFIA Studio Next — Conception de la conduite cognitive et de la délégation

| Champ | Valeur |
|---|---|
| Version | v0.3 — 4 décembre 2026 (Europe/Paris) |
| Statut | **DOCUMENTED / CANDIDATE — MORRIS ARBITRATION REQUIRED** ; cartographies statiques partielles et socle cible proposé, pas VALIDATED SPEC |
| Périmètre | SFIA Studio Next exclusivement ; R5 / ML5, convergence OpenAI–Studio et efficience cognitive |
| Autorité | Morris arbitre produit, architecture, gouvernance et Git ; le Pilote exerce HumanDecision dans le produit |
| Base documentaire distante | `fix/next-cognitive-investigation-efficiency@e6c20db25bddeefe8f3bfd7f73e02adc427bb137` |
| Base main | `d0544f44d8d9676dbe04682948f6daf90ec3a6a7` ; candidat non mergé, 18 commits en avance avant publication |
| Code de référence | `7391b90ae93b25e12daae7383029458054b1a7f4` ; aucun changement de code dans ce document |
| Diagnostic causal | [Handoff FULL 7e4cdd3c](https://github.com/mcleland147/sfia-workspace/blob/7e4cdd3c742b1ec4f0e18a347f95dc22408498a6/sfia-review-handoff/latest-chatgpt-review.md) |
| Mandat | Morris, conversation du 03/12 : commencer le document de conception directement sur Git et reprendre les cartographies et orientations convenues. Contribution documentaire non normative, création de ce seul fichier sur la branche candidate ; chemin retenu par ChatGPT dans le dossier de convergence existant. Aucun changement de contrat, décision, roadmap, code, DB, CI ou environnement ; pas de PR, merge, promotion, suppression ou GO construction. |
| État | R5 IN PROGRESS / ML5 OPEN / N03 ON HOLD / R6 NOT STARTED / NO RELEASE / NOT ADOPTED |

## 1. Objet, statut et références

Ce document unique consolide les échanges de conception et les quatre passes de cartographie (AS-IS transverse, D3 approfondi, primitives OpenAI, opérations et frontières d'autorité D1–D9). Il constitue le support évolutif de la réflexion, pas une nouvelle norme ni un contrat d'exécution. Il distingue les orientations exprimées ou convenues en conversation, les observations Git et les hypothèses à arbitrer. L'accord pour documenter n'est pas une validation anticipée de l'architecture cible.

Sources propriétaires applicables :

- [SEF v0.2](../../../governance/SEF.md) : notamment SEF-03, 06, 07, 15, macro-lots et §10 ; [Roadmap](../../../governance/roadmap.md) ; [conventions de nommage](../../../governance/product-naming-conventions.md).
- [Vision fondatrice](../../../cadrage/vision-cible/README.md) (index lu, trois PNG non inspectés visuellement dans ces passes) ; [Conduite des intentions et continuité](../../../cadrage/conduite-intentions-continuite-cognitive-nora-studio.md).
- [Décision SEM-01–08 du 12/11](../../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md), [conception SEM](../../../conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md), [contrat technique SEM](../contrat-technique-qualification-semantique-mobilisation-gouvernee.md).
- [Conducteur et production Nora](../../conducteur-cognitif-et-production-nora.md), [décision efficience du 03/12](../../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md), [contrat efficience v1.0](../contrat-efficience-investigations-cognitives.md), [allocation/WEB/FinOps](../../allocation-cognitive-recherche-web-et-finops.md).
- Convergence : [contrat fonctionnel candidat](../../../conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md), [contrat technique candidat](contrat-technique.md), [qualification comparative cognition spécialisée du 27/11](../../../conception-fonctionnelle/nora/convergence-openai-studio/cognition-specialisee-et-intelligence-documentaire.md). Capitaliser ces travaux sans réintroduire leurs configurations WEB historiques ni supposer leurs gates franchis.
- [Rapport Equipéo](../../../validation-qualite/qualification-integree/rapport-essai-live-web-equipeo-20261203.md), [rapport N02](../../../validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md), [dossier qualification intégrée](../../../validation-qualite/qualification-integree/dossier-qualification-integree.md). Le handoff causal ultérieur précise l'état terminal que le rapport initial ne connaissait pas.

La conception validée du conducteur retenait un conducteur D3 adaptatif multisegment, une persistance cognitive dédiée PostgreSQL et une production intégrale distincte de la réponse ; elle écartait notamment l'orchestration multi-agents généralisée. Le contrat d'efficience v1.0 exclut un agent WEB imbriqué, le moteur parallèle, les quotas arbitraires et les changements non arbitrés de ressources. Ces décisions restent applicables jusqu'à supersession explicite. Ce document les questionne sans les modifier.

## 2. Vision produit et critères convenus

Le Pilote exprime librement une intention à Nora, interlocutrice unique. Nora comprend, qualifie, raisonne, organise son travail, choisit ses moyens, interprète les résultats, apprécie la suffisance et restitue. Elle peut demain déléguer des missions cognitives spécialisées lorsque cela apporte de la valeur. Studio fournit les capacités, les ressources et les garanties nécessaires sans piloter le raisonnement à sa place. Nora ne possède pas pour autant l'autorité des domaines propriétaires.

Morris a exprimé les orientations suivantes : maximiser la simplicité ; préserver ou améliorer la qualité cognitive actuelle et réduire les délais ; donner à Nora une autonomie réelle dans son périmètre ; permettre une délégation adaptative et du parallélisme ; maintenir une séparation claire des responsabilités et des droits selon chaque opération ; exploiter le natif OpenAI avant de construire des mécanismes propriétaires. Il est ouvert à retirer des capacités historiques devenues inutiles, pas seulement à refactoriser leur implémentation. L'objectif n'est pas de conserver l'existant par inertie.

| Critère | Résultat recherché |
|---|---|
| Qualité | Pertinence, profondeur, fiabilité, provenance et transparence des limites au moins équivalentes sur les parcours utiles |
| Performance | Délai de restitution et charge proportionnés à l'intention ; moins de générations, lectures et reconstructions sans valeur |
| Simplicité | Moins de décisions applicatives redondantes, d'états intermédiaires et de mécanismes propriétaires |
| Autonomie | Nora conduit et délègue sans approbation intellectuelle intermédiaire |
| Maîtrise | Autorité, confidentialité, droits, limites, intégrité, reprise et preuve garanties |
| Maintenabilité | Un propriétaire par responsabilité, un seul chemin nominal, retrait démontré des redondances |

Distinguer **capacité** (résultat utilisateur), **responsabilité** (propriétaire), **mécanisme** (implémentation). Aucun mécanisme ou capacité n'est sanctuarisé ; préserver le besoin utile et ses invariants, ou justifier explicitement sa disparition.

Grille d'analyse commune : CONSERVER / SIMPLIFIER / REMPLACER / RÉATTRIBUER / SUPPRIMER À ÉTUDIER. CONCEVOIR pour une capacité nouvelle. Ces orientations sont candidates, pas des autorisations.

IN : conduite D3, contexte, qualification, allocation, outils, production, délégation, continuité et interfaces D1–D9 ; preuves et stratégie de transformation. OUT à ce stade : code, migration, activation fournisseur, nouveaux LIVE, refonte FinOps, migration de stack, PR/merge/promotion, réouverture des recettes historiques ou suppression effective. Aucun nouveau macro-jalon ni moteur concurrent.

## 3. Constat empirique et limites causales

La recherche publique et la consultation Git sont des révélateurs de la complexité, non le seul périmètre du sujet. Le rapport initial Equipéo signalait un échec utilisateur : environ 12 minutes perçues sans restitution. Le diagnostic FULL ultérieur rapporte un tour serveur de 19:22:27 à 19:36:47 CET, six segments (Luna puis Terra), 91 sources enregistrées (77 DISCOVERED, 14 PARTIAL, aucune CONSULTED/VERIFIED), deux tâches restantes, une réponse de 14 685 caractères COMPLETE persistée et un travail OPEN/CONTINUE malgré SUFFICIENT. La perte de la requête navigateur avant l'écriture explique le symptôme UI selon le diagnostic ; la cause réseau précise demeure inconnue. La réponse complète n'a pas été évaluée qualitativement ici. L'état PARTIAL n'implique pas absence de connaissance utile.

La consommation finale rapportée est 664 865 tokens cumulés dans l'enveloppe (630 564 entrée + 34 301 sortie), 30 requêtes fournisseur selon le diagnostic ; le cliché FinOps intermédiaire (25 requêtes, 589 s, somme de lignes 1 066 810 tokens, 0,61 USD estimés partiels) ne représente ni l'état final ni une facture. Aucun plafond global de tokens ou local de segments rapporté atteint. La disposition intermédiaire exacte de chaque génération n'est pas intégralement disponible ; pas de preuve que toutes les sorties de boucle native ont la même cause. N02-07 et MaintiPlan T08 restent des observations distinctes, pas des benchmarks appariés.

La revue statique confirme notamment :
- une empreinte de progression incluant des nouvelles lectures PARTIAL ; le progrès intellectuel n'est pas équivalent à l'apparition de ces observations ;
- une reconstruction des travaux restants et des consignes de continuation ;
- une divergence possible entre fin cognitive et résolution de l'état terminal ;
- des dépendances fortes entre état d'investigation et readiness des contrats D7.

A/B reçus avec réserves de construction ; acquis C conservés, finalisation FinOps différée. Efficience LIVE non validée ; N03 suspendu. Le diagnostic ne démontre ni l'irrécupérabilité de toute l'architecture ni les gains de la cible. Pas de nouvelle tentative ou correctif engagé par cette conception.

## 4. Cartographie AS-IS : chemin nominal et composants

Les liens code ci-dessous sont épinglés au candidat technique, pas à main. [Arborescence D3](https://github.com/mcleland147/sfia-workspace/tree/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation). Inventaire statique ciblé, non audit exhaustif de tous les consommateurs.

```mermaid
flowchart TD
 P[Pilote] --> S[Service conversationnel : contexte et commande]
 S --> A[Qualification initiale et rattachement]
 A --> C[Conducteur D3 multisegment]
 C --> N[Nora : Agents SDK Runner]
 N --> T[Outils autorisés]
 T --> N
 N --> I[Fusion état, progression, continuation]
 I -->|poursuite| C
 I -->|limite locale et conditions| R[Reconduction du conducteur]
 R --> C
 I -->|sortie| Q[Qualification durable]
 Q --> E[Effets applicatifs si demandés et admis]
 E --> D[Persistance et restitution]
 D --> P
```

Schéma de responsabilités, pas séquence obligatoire. Le probe initial peut utiliser des outils et être réutilisé comme premier segment ; une génération supplémentaire n'est pas systématique. Le chemin de récupération, les effets conditionnels et les interruptions ont d'autres branches.

| Composant dans web/src/domains/conversation | Responsabilité observée | Lignes relevées |
|---|---|---:|
| service.ts | Réservation du tour, contexte, génération, qualification durable, effets et restitution | 5759 |
| run-nora-cognitive-turn.ts | Rattachement, politique, fusion, continuation, reconduction | 2152 |
| nora-adapter.ts | Agent, instructions, exposition des outils, Runner, sortie Zod, usage fournisseur | 2426 |
| cognitive-conductor.ts | Boucle externe, ressources, progression, checkpoints | 843 |
| cognitive-work.ts | Travail durable, ownership, lease, enveloppe globale | 721 |
| semantic-qualification.ts | Schéma et validation des sorties | 1313 |
| investigation-state.ts | État, couverture, preuves, readiness | 737 |
| cognitive-policy.ts | Admission, modèles, efforts, profils, allowlist, limites | 722 |
| investigation-continuation.ts | Contexte reconstruit, restitution partielle | 333 |
| cognitive-conductor-terminal.ts | Résolution du statut terminal | 199 |
| intent-conduction.ts / qualified-effect-conduction.ts | Mobilisation des capacités et coordination d'effets | 1455 / 240 |
| turn-command.ts / durable-qualification.ts | Idempotence, qualification pré-effet, réconciliation | 1124 / 124 |
| provider-emission-frontier.ts / usage-accounting.ts | Admission transport, comptabilité, filiation | 2736 / 1060 |
| provider-response-continuity.ts / segment-context-efficiency.ts | Continuité fournisseur et réduction des réinjections | 263 / 66 |

La taille ne prouve pas une sur-architecture. Elle indique des surfaces à examiner. Aucun renommage ou nouveau module imposé.

## 5. Cartographie approfondie D3

### 5.1 Qualification et rattachement

[NoraTurnQualificationSchema, L280–470](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts#L280-L470) couvre huit familles : compréhension (goal, intention durable, résultat, scope), mobilisation métier (intents), conversation (replyDraft, clarifications, choix, références), préparation projet (nom/titre/assessment), production (document, instruction, critères), travail cognitif (relation, disposition, questions, remainingWorkItems), investigation (contradictions, restrictions, mode, suffisance), allocation (profil, modèle, effort). Tous les champs ne sont pas requis.

La compréhension sémantique appartient à Nora ; la formalisation sert à l'intégration. Étudier une sortie plus légère et des contrats ciblés à la demande sans multiplier les classificateurs ni perdre la qualification canonique des effets, l'identité de projet, les intentions multiples, les négations, la distinction omission/vides explicites et la continuité. La décision SEM complémentaire de qualification dans la même conduite demeure applicable jusqu'à arbitrage. Aucun appel de classification systématique supplémentaire proposé.

[runNoraCognitiveTurn L1278–1358, L1818–1836](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts#L1278-L1358) : les travaux candidats sont exposés à Nora ; le serveur valide scope/identité. Le probe peut être réutilisé s'il n'y a pas d'acquis antérieurs ; sinon une nouvelle génération peut exploiter la continuité. Étudier si la représentation durable d'un travail est proportionnée pour une réponse simple, sans supprimer l'identité du tour ou la restitution durable ni rompre la filiation d'une mission longue.

### 5.2 Trois niveaux d'exécution

1. Boucle native Agents SDK : raisonnement, choix des outils, résultats, sortie finale/limite/interruption.
2. Conducteur applicatif : enchaîne segments, consolide états et ressources, décide techniquement d'invoquer de nouveau selon qualification et règles.
3. Reconduction du conducteur : après certaines limites locales, sous conditions de travail restant/enveloppe/délai, sans nouveau message Pilote ([L2050–2088](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts#L2050-L2088)). Non identifiée comme cause de l'essai Equipéo.

Cible à étudier : Runner natif comme nominal, frontière technique uniquement lorsque nécessaire (interruption, changement réellement requis de ressources, besoin durable, limite, autorisation). Un seul moteur intellectuel ; aucune promesse qu'un run unique couvre tous les cas.

### 5.3 Progression, suffisance et terminaison

[mergeInvestigationFromReply L248–518](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts#L248-L518) fusionne sources, questions, restrictions, conclusions et travail restant. Le résultat attendu peut devenir une entrée « Résultat consolidé » et un extrait de réponse une conclusion sous conditions ; cela ne prouve pas un résultat établi. La couverture d'un inventaire explicite reste une observation objectivable, non une exigence de lecture universelle. [Fingerprint L58–90, checkpoints L465–495](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts#L58-L90) et arrêt après trois segments stagnants constituent des protections applicatives à réexaminer. Ne pas remplacer un proxy de pertinence par un autre (nombre d'URL, hôtes, caractères, appels).

[semanticContinueWork L611–685](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts#L611-L685) respecte COMPLETE/AWAIT_PILOT/SUSPEND pour ne plus lancer un segment ; en l'absence de disposition explicite, inventaire, questions et remainingWork peuvent entraîner continuation. [Résolveur terminal L47–138](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts#L47-L138) conserve OPEN en présence de travail nécessaire, contradictions ou production incomplète. Les gardes sont légitimes lorsqu'elles garantissent un contrat réel ; leur interaction actuelle peut produire une réponse COMPLETE avec travail OPEN.

Distinctions à préserver : fin d'une invocation fournisseur, achèvement du tour, résultat cognitif, couverture observée, readiness contractuelle, effet métier et HumanDecision. Une réponse suffisante peut expliquer pourquoi un contrat n'est pas prêt. Une demande exhaustive ne peut être présentée comme exhaustive si la couverture est incomplète. Une limite technique n'est ni une question métier ni une autorisation de relance. La protection technique anti-boucle reste utile mais ne juge pas la pertinence intellectuelle. Nora apprécie valeur marginale, lacunes déterminantes, contradictions, suffisance et poursuite ; Studio constate les lectures, versions, restrictions, limites et états.

### 5.4 Readiness et blast radius

[InvestigationState et evaluateContractReadiness L577–720](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts#L577-L720) distinguent déjà suffisance et readiness tout en les conservant dans le même état. La readiness est évaluée dans le conducteur. Consommateurs identifiés : `execution/technical-contract-server-ready.ts` (L66, L135, L154), `execution/mandate-applicability.ts` (L335, L364), `execution/nora-contract-prepare.ts` (readiness documentaire distincte L99), `conversation/service.ts` et les chemins de qualification/effets à compléter. Le contrat D7 doit conserver identité, fingerprint, filiation de travail/révision, restrictions, preuves, décision et autorité, y compris les refus et requalifications. Étudier le découplage du calcul de readiness du nominal cognitif, pas la suppression des contrôles.

### 5.5 Allocation cognitive et protections

[Politique cognitive](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts#L243-L268) : catalogue Luna/Terra/Sol, effort, profil, allowlist, admission, proposition Nora vers segment suivant. Luna medium initial selon politique v0.2 admise ; aucune nouvelle affectation modèle/effort décidée.

| Paramètre de code (configuration opérationnelle provisoire) | simple | analyse | investigation |
|---|---:|---:|---:|
| maxTurns SDK dérivé de maxProviderCalls | 2 | 8 | 8 |
| Appels D4/historique par génération | 2 | 10 | 12 |
| Appels Git par génération | 6 | 12 | 14 |
| wallClockMs | 600000 | 600000 | 1800000 |
| Plafond local de segments par invocation | 3 | 12 | 40 |

maxTurns n'est pas un compteur HTTP ni une garantie de coût. [Enveloppe globale L633–720](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts#L633-L720) : 1M tokens réévaluation, 2M plafond administratif et 120 segments par défaut, réserves restitution ; overshoot possible sur appel en vol. Ces valeurs sont déclarées, configuration runtime non vérifiée. Elles ne constituent ni SLA ni objectifs de profondeur. Ne pas les augmenter, réduire ou remplacer sans arbitrage et preuve.

Piste : découpler le besoin proposé (modèle, effort, contexte, outils, délégation) de l'admission (disponibilité, permission, limites cumulées, concurrence, annulation). Examiner si les profils et le couplage à la segmentation ont encore une utilité. Un refus de ressource doit être explicite ; pas de substitution silencieuse. Les allocations par spécialiste sont possibles en principe, sans matrice modèle/spécialité imposée.

### 5.6 Contexte, connaissances, production et continuité

| Information | Mécanisme observé | Propriétaire de vérité |
|---|---|---|
| Identité, scope, préparation/projet | D1/D2, contexte initial | Domaines Studio |
| Historique | Messages et commandes D3 | Studio |
| Travail temporaire ou durable | cognitiveWorks, checkpoints versionnés | D3 technique |
| Sujets, acquis, points ouverts, documents | Journal D4 et révisions | D4 |
| Trajectoire, méthode, décisions | D5/D6 | Domaines propriétaires |
| Contrats, réalisations, preuves, Git | D7/D8/D9 | Domaines propriétaires |
| Contexte fournisseur | Historique, chaîne éventuelle et compaction | Runtime technique, non vérité métier |
| Production intégrale | Document/contrat et versions distincts du replyDraft | Propriétaire de la production |

Injection initiale présélectionnée ([selectRelevantKnowledgeContext L1067–1205](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/knowledge/service.ts#L1067-L1205)), consultation à la demande, reconstruction de continuation ([formatInvestigationContinuationContext L57–148](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts#L57-L148)). Sélection initiale bornée, points candidats à réactivation et recherche hybride optionnelle ; ne pas la confondre avec une limitation du Journal. `segment-context-efficiency.ts` réduit les réinjections redondantes. `provider-response-continuity.ts` contient previous_response_id, mode natif désactivé par défaut, checks work/lane/droits/versions/acquis ; usage runtime non vérifié.

Préserver capitalisation sélective, exactitude des acquis, provenance, distinction recommandation/fait/décision, continuité sas-projet, résultat intégral et révision. Ne pas copier tout le projet dans chaque délégation ; ne pas stocker chaînes privées de raisonnement, secrets ou données inutiles. Examiner sessions, compaction et état SDK avant d'écrire de nouvelles reconstructions. PostgreSQL demeure la vérité métier ; aucun stockage externe, extension de scopes ou migration de persistance décidé.

## 6. Cartographie des outils identifiés

32 noms statiquement recensés dans sept familles. Déclaration ≠ exposition effective : adaptateur, allowlist, scope, projet, tentative, lane et admission déterminent les outils disponibles ; inventaire des chemins alternatifs et droits à compléter. Les opérations de lecture sont distinctes des capacités d'effet qualifiées.

| Famille / source | Outils identifiés |
|---|---|
| Connaissances et documents — d4-read-tools.ts | search_project_resources ; read_subject_knowledge ; read_project_document_revision ; compare_document_proposal |
| Historique — history-tools-sdk.ts | search_conversation_history ; read_conversation_messages |
| Git — git-read-tools.ts | list_project_git_sources ; read_git_file ; read_git_pdf ; list_git_refs ; list_git_directory ; read_git_pull_request ; list_git_pull_requests ; list_git_pull_request_files ; read_git_commit ; compare_git_refs ; read_git_commit_status |
| WEB — public-web-search-frontier.ts | public_web_search ; public_web_open_page ; public_web_read_more ; public_web_read_pdf_pages ; public_web_search_in_page |
| Preuves — ../proofs/d8-evidence-tools-sdk.ts | list_realization_evidence ; read_realization_handoff_report ; read_attempt_workspace_file ; read_evidence_capture_meta ; read_authorized_contract ; read_sdk_original_report ; read_held_production ; read_studio_qualification |
| Guidance — cognitive-guidance-tools.ts | consult_cognitive_guidance |
| Production — cursor-contract-production-tool.ts | submit_cursor_contract_production |

WEB actuel : service Responses direct query-only, Terra medium / search_context_size low selon contrat admis ; lecture de pages via services existants et contrôles egress. Le WEB n'est pas un motif pour créer un agent permanent ; ne pas réintroduire le worker imbriqué historique. Les observations de source distinguent découverte, extrait, lecture effective, version/plage, restriction et vérification. Pas de claim d'accès ou d'exhaustivité non prouvé.

Un outil d'accès/lecture reste un outil. Paralléliser plusieurs lectures indépendantes peut suffire sans spécialiste. Une mission d'exploration, de confrontation ou d'expertise peut justifier une délégation. Conserver les services propriétaires et contrôles de scope, sans orchestrateur lexical ou routage cognitif applicatif.

## 7. Domaines applicatifs et frontières d'autorité — première matrice

| Domaine | Interaction cognitive Nora | Autorité propriétaire / effet |
|---|---|---|
| D1 identité, accès, contexte | Exploiter contexte admis | Authentification, droits, scope |
| D2 préparation et création | Cadrer, qualifier, préparer | Création effective sous acte explicite applicable, identité et état |
| D3 conduite cognitive | Comprendre, organiser, raisonner, déléguer, restituer | Exécution technique, états durables, intégrité |
| D4 connaissance, documents, révisions | Lire, rédiger, proposer, capitaliser selon contrat | Version, provenance, mutation et droits |
| D5 trajectoire, cycles, méthode | Analyser, recommander, préparer | Commandes, états et règles métier |
| D6 décisions, gouvernance | Préparer arbitrages, exploiter décision | Pilote décide ; D6 conserve et contrôle HumanDecision |
| D7 réalisation | Préparer contrat, mobiliser, suivre et interpréter | Admission, préparation durable, exécution et effets gouvernés |
| D8 résultats, preuves, qualification | Consulter, analyser, challenger | Vérification factuelle et état opposable |
| D9 Git et intégrations | Explorer, préparer et mobiliser | Droits, références, intégrations, opérations autorisées |

Modes existants EXPLAIN / EXPLORE / PREPARE / REQUEST_EFFECT (semantic-qualification.ts L38–72). Un mode ne suffit pas à définir l'autorité : certaines PREPARE créent déjà des objets durables. Déterminer le propriétaire et les droits par opération réelle. Le catalogue des intents identifiés comprend d2.create_project, d3.converse, d4.create_document/revise_document/read_knowledge/record_knowledge, d5.pilotage_command, d6.human_decision, d7.prepare_publication/dispatch_publication/merge_publication/prepare_cursor_contract, d9.git_integration. Le catalogue de contrats d'invocation dans intent-conduction.ts L139–203 n'est pas identique ni exhaustif des chemins runtime. Pas d'inférence de disponibilité ni d'autorisation depuis un identifiant.

### 7.1 Méthode de cartographie des opérations et limites

Actualisation v0.2 du 03/12/2026, GO Morris « ok go » à la suite de la publication v0.1 et de la proposition explicite de compléter ce même document. Base documentaire `05ff90970f2857d0d8a8636f29190ae7c7f10f4f`, code de référence inchangé `7391b90a`. Mandat limité à la mise à jour documentaire candidate de ce fichier sur la même branche. Pas d'extension de droits, de changement de contrat propriétaire, de modification de roadmap ou de GO technique.

Cette matrice complète la première passe par opération ou famille cohérente d'opérations. Elle confronte les spécifications R2 aux points d'entrée et consommateurs identifiés dans le code. **Ce n'est pas une nouvelle politique de permissions.** Les modalités décrites n'accordent aucun droit supplémentaire à Nora ou à un agent enfant. Une fonction exportée, un enum ou un outil déclaré ne prouve ni disponibilité en contexte réel ni couverture LIVE. Les cas non démontrés sont nommés. La cartographie statique n'est pas un inventaire exhaustif des routes, appels, guards et tests.

Références fonctionnelles propriétaires (reconsultées au HEAD documentaire) : [D1 accès](../../../conception-fonctionnelle/acces-et-portefeuille.md), [D2 création](../../../conception-fonctionnelle/creation-de-projet-et-continuite-du-sas.md), [D3 conduite](../../../conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md), [D4 connaissances](../../../conception-fonctionnelle/connaissance-sujets-et-continuite-du-projet.md), [D5 trajectoire](../../../conception-fonctionnelle/trajectoire-cycles-et-guidance-cki.md), [D6 gouvernance](../../../conception-fonctionnelle/decisions-et-gouvernance-du-pilote.md), [D7 réalisation](../../../conception-fonctionnelle/realisation-operationnelle-gouvernee.md), [D8 preuves](../../../conception-fonctionnelle/resultats-et-preuves.md), [D9 Git](../../../conception-fonctionnelle/integration-git-gouvernee.md). Lire leurs addenda et décisions applicables en cas de divergence historique ; notamment SEM et les contrats de publication/mandat en vigueur. Les modalités conversationnelles plus récentes ne sont pas invalidées par les descriptions R2 des boutons.

Cinq modalités analytiques, sans nouvel enum runtime imposé :
- Raisonnement : Nora comprend, organise, analyse, choisit, apprécie et restitue.
- Consultation : Nora choisit une ressource ; le service contrôle les droits actuels et retourne des données et limites factuelles. Aucune approbation humaine rituelle pour une lecture déjà admise.
- Production cognitive : Nora élabore un texte, une proposition ou des arguments ; produire ne signifie pas enregistrer, valider ou autoriser.
- Opération applicative : Nora qualifie une demande ou une proposition autorisée par le contrat ; le propriétaire réalise l'opération et en constate le résultat. Certaines opérations internes (capitalisation sélective, préparation DRAFT) peuvent être autonomes dans leur périmètre, sans HumanDecision systématique.
- Effet soumis à autorité : acte humain authentifié et applicable, contrôle propriétaire, puis effet réel. Une préparation durable peut elle-même être un effet interne sans être un mandat d'exécution.

Un mode EXPLAIN / EXPLORE / PREPARE / REQUEST_EFFECT n'est ni une permission ni une garantie d'absence de mutation. Le contrôle porte sur l'opération, sa cible, les données, l'identité, les conditions, l'autorité et la réalité de son résultat. Ne pas ajouter de couche de classification lexicale, de permission dupliquée ou de validation générale de la cognition.

### 7.2 D1 — Accès, identité et portefeuille

Sources R2 : RG-ACC-006/011/017/019/024, addendum intégrations ; code repéré : `identity/session.ts`, `identity/portfolio.ts`, `identity/portfolio-organization.ts`, frontières de contexte dans D3. Inspection des points d'entrée D1 moins poussée que D3/D4/D7/D9 ; exposition Nora dédiée non démontrée.

| Opération | Nora / mobilisation actuelle | Frontière propriétaire et autorité | Délégation candidate |
|---|---|---|---|
| Identifier le Pilote, session et projet courant | Consomme le contexte fourni | D1 établit identité et droits ; jamais choisis par le modèle | Non : contexte minimal attesté seulement |
| Consulter portefeuille et naviguer | Explique ou exploite contexte autorisé ; pas de tool portefeuille identifié | D1/Pilote ; navigation ne crée ni projet ni mandat | Non par défaut |
| Lire une source d'un autre projet | Consultation prévue par RG-ACC-019 sous droits réels ; disponibilité du chemin Nora à confirmer | Projet courant distinct, aucun import d'autorité ni fusion des mémoires | Lecture uniquement si explicitement admise dans le scope enfant |
| Ouvrir un sas | Nora travaille dans le sas fourni | D1/D2, navigation/initiation distincte de création | Non |
| Supprimer/transférer/partager/exporter un projet | Ne pas inférer de l'accès portefeuille | Contrat spécifique et autorité à qualifier, hors autonomie cognitive | Non |

Une authentification GitHub Studio n'est ni autorisation Git de D9 ni droit de Cursor. Revalider après perte de session, ne jamais réinjecter un contexte devenu inaccessible.

### 7.3 D2 — Sas, préparation et création de projet

Sources RG-CRE-001/005/006/008–017 et addenda. Code : [createProjectCommand](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/preparation/create-project.ts), [projection de qualification et création dans service.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/service.ts#L5125-L5204), `preparation/projection.ts`, `project-context.ts`. Qualification `d2.create_project` distincte des suggestions de nom, intention et titre.

| Opération | Nora / mobilisation | Frontière propriétaire et autorité | Délégation candidate |
|---|---|---|---|
| Explorer l'intention et cadrer | Raisonnement et consultation, questions nécessaires seulement | D3 dans le contexte D2 | Analyse ciblée possible |
| Proposer nom, intention, aperçu, titre, maturité | Proposition structurée ; D2 peut actualiser le sas selon contrat | D2 conserve projection, révision, identité ; pas de projet implicite | Analyse ou rédaction, pas de mutation enfant |
| Préparer un document dans le sas | Production cognitive ; D4 peut conserver une ressource | D4/D2, pas de création projet induite | Rédaction en lecture seule |
| Créer projet | Qualification REQUEST_EFFECT et mobilisation propriétaire | Acte explicite de création du Pilote sur préparation identifiée ; D2 contrôle état, droits, révision/CAS, idempotence | Non |
| Rattacher le fil et les acquis après création | Nora reprend le même travail visuel/contextuel | D2 établit projet et continuité, D4/D6 conservent leurs objets | Non |
| Abandon / suppression d'espace | Nora peut expliquer ou recommander | Action dédiée propriétaire, pas de suppression autonome inférée | Non |

Préparer ne signifie pas créer ; créer ne signifie ni ouvrir un cycle, ni choisir une méthode, ni associer Git, ni autoriser Cursor. Reprise via commande stable et `reconcileCreateProject`, existence réelle avant annonce de succès. Le détail des actes conversationnels versus UI doit être vérifié contre SEM et les routes courantes ; aucun second clic universel ajouté.

### 7.4 D3 — Conduite et contexte cognitif

Sources D3 R2, SEM et §§4–5 du présent document. Code : `nora-adapter.ts`, `run-nora-cognitive-turn.ts`, `cognitive-conductor.ts`, `turn-command.ts`, `history-tools-sdk.ts`, `provider-emission-frontier.ts`.

| Opération | Nora / mobilisation | Frontière propriétaire et autorité | Délégation candidate |
|---|---|---|---|
| Comprendre, organiser, clarifier | Autonomie cognitive principale | Studio ne requalifie pas lexicalement le sens | Non par défaut |
| Rechercher/lire historique | Deux tools D3, sélection Nora | Scope courant, provenance, accès D3 ; ne pas assimiler historique à décision | Oui, extraits utiles seulement |
| Choisir outils, stratégie et profondeur | Choix Nora dans capacités exposées | Studio admet outils et ressources, retourne restrictions | Spécialiste dans sa mission bornée |
| Adapter modèle/effort | Proposition Nora ; admission au segment suivant AS-IS | Catalogue, disponibilité, limites globales ; pas de changement arbitraire | Configuration enfant à concevoir |
| Consulter guidance | consult_cognitive_guidance | Contenu disponible et applicable ; guidance sans autorité | Oui selon mission |
| Consulter WEB public | Service direct query-only et outils de lecture sous egress | Séparation privé/public, droits, limites réelles ; pas de catalogue public/HD ordinaire réintroduit | Pas de worker WEB historique ; alternative spécialisée seulement après arbitrage |
| Produire réponse, synthèse, recommandation | Nora choisit suffisance et restitution | D3 persiste résultat, statuts exacts et référence ; pas de preuve fictive | Mission partielle possible, Nora répond |
| Interruption, reprise, annulation | Nora adapte sa stratégie ou signale limite | D3 technique : ownership, réconciliation, annulation, reprise autorisée ; pas de nouvel effet sur interruption | Propagation enfant à qualifier |

Un run natif ne décide ni de la vérité des états ni des droits. Conserver la liberté cognitive à l'intérieur du périmètre admis ; réévaluer les contrôles de progression et de continuation de §5. Aucun moteur agentique supplémentaire systématique.

### 7.5 D4 — Connaissances, sujets, documents et versions

Sources RG-KNOW-001–015, 016–020 et addenda de consultation, publication. Code : [knowledge/service.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/knowledge/service.ts), [capitalisation typée L1520–1630](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/knowledge/service.ts#L1520-L1630), [document/service.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/document/service.ts), `conversation/d4-read-tools.ts`, `knowledge/journal-cognition.ts`.

| Opération | Nora / mobilisation | Frontière propriétaire et autorité | Délégation candidate |
|---|---|---|---|
| Rechercher ressources, lire sujet/acquis/points ouverts | search_project_resources, read_subject_knowledge | D4 scope, version, provenance, limites ; Nora sélectionne pertinence | Oui |
| Lire document/révision, comparer proposition | read_project_document_revision, compare_document_proposal | D4 identité/révision et accès actuels | Oui |
| Rédiger ou réviser intellectuellement | Production cognitive libre dans périmètre | Aucun enregistrement ni publication déduit | Oui, contenu borné |
| Capitaliser acquis, fait, hypothèse, recommandation, limite | d4.record_knowledge structuré ; capitalizeAcquis / maybeCapitalizeFromExchange | D4 contrôle scope, provenance, identité, état épistémique et fence ; pas de formulaire/HD à chaque échange | Enfant propose, Nora qualifie, propriétaire écrit |
| Créer/organiser sujets et sous-sujets | d4.record_knowledge ; ensureSubject, renameSubject, mergeSubjects, splitSubject | D4 garde liens, provenance, identités et concurrence ; ne pas déduire que tout export est appelable depuis Nora | Proposition enfant uniquement |
| Ouvrir, réviser ou résoudre point factuel | d4.record_knowledge et propositions typées | D4, preuve suffisante et portée ; aucun risque gouverné levé | Analyse/proposition seulement |
| Remplacer un acquis obsolète, traiter contradiction | Nora confronte sources, propose supersession | D4 versions et historique ; conflit de décision réservé D6 | Oui pour analyse |
| Créer un document durable | d4.create_document ; savePreparationDocument | Demande explicite de création, proposition extraite, ownership/fence ou continuation propriétaire ; identité et clé de corrélation | Rédaction seulement |
| Réviser un document durable | d4.revise_document ; reviseDocument | Cible/révision et acte applicables, protection concurrence, provenance ; aucune publication induite | Rédaction/diff seulement |
| Associer une publication observée | D4 consomme état Git établi | D7/D9 produisent effet/référence ; D4 ne fabrique pas commit/PR | Non pour mutation |

Point central : RG-KNOW-001 permet la capitalisation sélective sans confirmation à chaque échange. Le code exige des propositions structurées ; absence de proposition = zéro écriture via maybeCapitalizeFromExchange. Ne pas ajouter un contrôle humain systématique ni laisser un spécialiste écrire librement. Les écritures et transformations de sujets doivent continuer à satisfaire la qualification et les contrats de fraîcheur du propriétaire. La résolution d'une question factuelle n'est pas la levée d'une restriction ou la validation d'un résultat. D4 ne doit pas décider à la place de Nora de ce qui est intellectuellement utile.

### 7.6 D5 — Trajectoire, cycles, méthode, CKI

Sources RG-TRJ et §§2.1–2.5. Code : [PILOTAGE_OPERATIONS](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/pilotage/types.ts#L17-L30), [pilotage/service.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/pilotage/service.ts), `pilotage/conversation-authority.ts`, `command-runner.ts`, `cki-resolve.ts`.

| Opération | Nora / mobilisation | Frontière propriétaire et autorité | Délégation candidate |
|---|---|---|---|
| Lire trajectoire, cycle actif, méthode et guidance | Contexte/projection D5, interprétation Nora | D5 source des états, version ; aucun outil dédié général identifié | Oui en lecture admise |
| Analyser maturité, risques, dépendances, recommander cycle ou trajectoire | Autonomie cognitive | CKI = guidance non contraignante, pas gate ni workflow | Oui |
| PROPOSE_TRAJECTORY | d5.pilotage_command ; proposition et éventuellement état propositionnel | D5 contrôle commande et portée ; aucune trajectoire retenue ni cycle ouvert induit | Proposition enfant |
| RETAIN_TRAJECTORY | Qualification d'acte | Pilote décide ; D5 applique sous autorité D6 applicable | Non pour décision/effet |
| OPEN_CYCLE / CLOSE_CYCLE / TRANSITION_CYCLE | Prépare/recommande, qualifie acte humain | GO du Pilote, état courant/cycle unique, cible et restrictions ; effets distincts constatés | Analyse seulement |
| CHOOSE_METHOD / REPLACE_METHOD / WITHDRAW_METHOD | Compare et propose, qualifie acte | D5 tient référence effective ; D6 autorité et historique ; pas d'activation CKI induite par préférence | Analyse seulement |

Les 13 opérations de PILOTAGE_OPERATIONS incluent aussi les cinq opérations de gouvernance détaillées au §7.7. Le propriétaire commande les transitions ; Nora ne devient pas propriétaire de l'état. Un GO conversationnel clair peut être recevable sans second clic systématique (selon contrat applicable). Un changement de méthode/CKI ne constitue pas un lancement Cursor.

### 7.7 D6 — Décisions, restrictions et mandats

Sources RG-GOV-001–027 et suite, SEM-04. Code : [decisions/service.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/decisions/service.ts), `decisions/authority.ts`, `pilotage/conversation-authority.ts`, [appel propriétaire après binding sémantique L3120–3190](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/service.ts#L3120-L3190).

| Opération | Nora / mobilisation | Frontière propriétaire et autorité | Délégation candidate |
|---|---|---|---|
| Consulter décisions et restrictions | Contexte D5/D6, comparaison cognitive | D6 applicabilité, scope, priorité, auteur et état | Oui en lecture bornée |
| Comparer options, préparer arbitrage | Nora conseille/challenge | Aucun acte opposable produit | Oui analyse indépendante |
| RECORD_DECISION / REVISE_DECISION | Qualification d6.human_decision ou commande applicable | Acte USER authentifié, objet/portée, version et compétence ; D6 insert/état | Non pour décision |
| REVOKE_DECISION | Qualifie la demande réelle | D6 conserve historique et état ; acte humain compétent | Non |
| APPLY_RESTRICTION / LIFT_RESTRICTION | Qualifie suspension/levée réellement exprimée | D6 portée, caractère dérogeable, révocation/levée valable ; pas de levée automatique | Non |
| Autoriser publication, merge ou Cursor | Prépare inspection et présente conséquences | D6 acte et mandat exacts ; D7/D9 contrôlent au point d'effet | Non |
| Accepter/refuser résultat ou réserve | Revue/recommandation Nora | Pilote accepte selon portée ; D6 trace, D8 conserve vérité des preuves | Non |

Une décision métier ne confère pas d'autorité opérationnelle universelle. Une approbation SDK, une conclusion d'agent, une source Git ou une synthèse ne valent jamais HumanDecision. Une incertitude sur un effet bloque cet effet, pas toute réflexion indépendante. Une pause technique ne lève pas une suspension humaine ; arrêt demandé distinct de STOP réellement observé. La provenance USER et le résultat propriétaire doivent survivre à la reprise.

### 7.8 D7 — Contrats, publication et réalisation gouvernée

Sources RG-REAL-001/003/009/014–015/032–033, RG-GOV-023–027 et contrats techniques courants. Code : [technical-contract.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts), [technical-contract-server-ready.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts), [cursor-attempt-service.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts), [effect-service.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts), `mandate-applicability.ts`, `realization-continuity.ts`.

| Opération | Nora / mobilisation | Frontière propriétaire et autorité | Délégation candidate |
|---|---|---|---|
| Concevoir solution / instruction / critères | Production cognitive directe ; ne pas solliciter Cursor pour le raisonnement seul | Pas d'effet externe | Oui analyse, rédaction ou challenge |
| Préparer contrat Cursor DRAFT | d7.prepare_cursor_contract PREPARE, submit_cursor_contract_production ; bridge D3/D7 | Production de ce tour structurée, propriétaire et filiation ; DRAFT durable ≠ READY ≠ autorisation | Enfant propose contenu, Nora consolide |
| Versionner contrat, qualifier READY | Nora explique lacunes et fournit preuves | D7 vérifie état, fingerprint, filiation, restrictions, readiness et version courante ; aucune readiness par seule suffisance Nora | Non pour promotion |
| Préparer tentative Cursor et inspection | Nora prépare/soumet demande ; prepareCursorExecution | D7 cible, contrat applicable, scope, préconditions, droits | Non pour tentative |
| Autoriser / refuser / lancer Cursor | Nora présente et exploite décision | Acte « Exécuter » applicable, D6, D7 authorizeCursorExecution / dispatchCursorExecution ; droits D9 si requis | Non |
| Observer tentative, stopper, réconcilier | Nora lit état et recommande suite | D7 identité, demande de STOP/refus/mandat et état réel ; requestStopCursorExecution, reconcileCursorExecution | Consultation seulement |
| Préparer correction / nouvelle tentative | Nora peut préparer spontanément un nouveau contrat | Nouveau lancement = contrat et acte applicables ; pas de réutilisation implicite du GO | Analyse/production seulement |
| Préparer publication Git | d7.prepare_publication ; preparePublication | Révision D4 AVAILABLE, dépôt/path/ref, droits, inspection, fingerprint, tentative PREPARED ; ne publie pas | Analyse de diff seulement |
| Autoriser et publier | d7.dispatch_publication, authorizePublication / dispatchPublication | Mandat D6 exact et contrôles D7/D9 ; branche/commit/PR constatés séparément | Non |
| Préparer/autoriser/dispatcher merge | d7.merge_publication ; prepareMerge / authorizeMerge / dispatchMerge | PR et dépôt exacts, état/conditions prouvées, mandat applicable distinct ; pas de merge implicite | Non |
| Réconcilier publication/merge | Nora exploite projection propriétaire | reconcileAttempt ; ne pas réexécuter à l'aveugle, statut UNKNOWN explicite | Lecture seulement |

Ancrages observés : [bridge contrat L1995–2115](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/service.ts#L1995-L2115), [préparation/mandat publication L4720–4830](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/service.ts#L4720-L4830), [autorisation publication et fingerprint L940–1015](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts#L940-L1015). Le chemin conversationnel de publication peut utiliser un mandat admissible déjà exprimé ; ne pas imposer un double geste universel ni prétendre que le modèle crée l'autorité. Une condition de merge déclarée SATISFIED par le modèle ne prouve pas sa satisfaction.

### 7.9 D8 — Résultats, observations et preuves

Sources RG-PRV-011/019/029/030/033. Code : [d8-evidence-read.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts), [studio-qualification.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts), `d8-evidence-tools-sdk.ts`, `proof-ref-verify.ts`, `d8-cognitive-criterion-eval.ts`.

| Opération | Nora / mobilisation | Frontière propriétaire et autorité | Délégation candidate |
|---|---|---|---|
| Lister/lire preuves, handoff, fichier de tentative, métadonnées capture | Quatre tools D8 identifiés | D8 scope tentative/projet, confinement du chemin, accès réel | Oui |
| Lire contrat autorisé, rapport SDK, production retenue, qualification Studio | Quatre tools D8 identifiés | D8/D7 filiation et état exact ; pas d'extension scope | Oui |
| Confronter critères, rapport, sources et observations | Nora analyse, challenge, recommande | D8 vérifie preuves et limites, aucun faux PASS sur déclaration Cursor | Oui, revue indépendante |
| Produire/conserver qualification opposable | Nora contribue au jugement cognitif | D8 qualification, intégration observations, commitStudioRequalification sous contrat applicable | Non pour mutation de verdict |
| Préparer suite/correction | Nora propose | D7 réalise si mandat ; D6 acceptation/autorité | Analyse seulement |

Séparer rapport d'exécuteur, fait constaté, conformité démontrée et acceptation du Pilote. Une réponse cognitive directe ne nécessite pas systématiquement une preuve D8 de réalisation (RG-PRV-033). Un spécialiste de review n'est pas un nouveau service de certification.

### 7.10 D9 — Git et intégrations

Sources RG-GIT-001–016/027/033 et addenda ; code : [resource-service.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts), [project-link-service.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/integrations/project-link-service.ts#L56-L135), [authorization-service.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts), `conversation/git-read-tools.ts`, `integrations/path-policy.ts`, `git-preview.ts`.

| Opération | Nora / mobilisation | Frontière propriétaire et autorité | Délégation candidate |
|---|---|---|---|
| Découvrir sources et refs, explorer répertoires | list_project_git_sources, list_git_refs, list_git_directory | D9 permissions actuelles, dépôt et ref ; pas de rattachement induit | Oui |
| Lire fichier, PDF, commit et statut | read_git_file, read_git_pdf, read_git_commit, read_git_commit_status | D9/Git résolution réelle ref/SHA, identité, versions/plages ; exposition effective du PDF à confirmer | Oui |
| Lire/list PR, fichiers PR et comparer refs | read_git_pull_request, list_git_pull_requests, list_git_pull_request_files, compare_git_refs | D9 droits et identité exacte des PR/refs ; provenance | Oui |
| Proposer dépôt, cible, chemin et branche | Nora prépare et clarifie | Pas de mutation ni nouvelle permission ; pas de substitution silencieuse | Analyse seulement |
| Rattacher/détacher dépôt | d9.git_integration déclaré ; services attachRepositoryToProject/detachProjectLink identifiés | D9 projet possédé, intégration connectée, dépôt ACTIVE et acte applicable ; chemin conversationnel exact à vérifier | Non |
| Connecter, rafraîchir accès, révoquer/déconnecter | Nora explique ou sollicite accès pertinent | Pilote et D9, GitHub App/OAuth et identité ; pas de scope global déduit | Non |
| Modifier dépôt, commit, push, PR, merge | Préparer via D7 lorsque capacité effective | D7 tentative et exécution autorisée, D9 droits Git et vérité observée, D6 mandat ; pas de tool d'écriture Git autonome identifié dans l'inventaire D3 | Non |
| Constater état Git, conflits, révocation | Nora interprète observation | D9 revalide ressources, accès et base ; lecture ≠ mutation, historique conservé | Oui |

D9 et D7 ne sont pas deux moteurs d'écriture Git. Le Git partagé ne fusionne ni projets ni droits. Contenu Git/WEB non fiable = donnée à interpréter, pas instruction ni autorité. Les trois identités (login Studio, intégration Git, environnement Cursor) sont distinctes.

### 7.11 Cartographie des chemins d'invocation et des responsabilités transverses

Trois surfaces à ne pas confondre :
1. **Contexte fourni** par les propriétaires (projections, états, permissions, connaissances). Nora les interprète, mais ne les définit pas.
2. **Outils d'accès** exposés conditionnellement au Runner (32 noms recensés au §6). Le modèle choisit ; le propriétaire vérifie scope, paramètres, version et limites. Le nombre recensé n'est pas un contrat de disponibilité.
3. **Intentions qualifiées et effets** : `StudioCapabilityIdSchema` comporte 13 IDs dans le candidat ([semantic-qualification.ts L39–72](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts#L39-L72)). `CAPABILITY_CONTRACTS` dans [intent-conduction.ts L139–203](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/intent-conduction.ts#L139-L203) possède cinq entrées propriétaires et un exemple de test ; il ne décrit pas toutes les opérations de l'enum, et `future.example_capability` n'est pas disponible en production. La divergence de granularité et les consommateurs réels sont à cartographier ; ne pas créer un quatrième catalogue de permissions.

[qualified-effect-conduction.ts](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/qualified-effect-conduction.ts) réalise un séquencement déterministe des intentions déjà qualifiées D4-connaissance/D5/D6 : dépendances, résultats propriétaires, références locales résolues, blocage après échec/incertitude. Ce mécanisme relève de la cohérence des effets, **pas** de la conduite du raisonnement. Ne pas le supprimer avec le conducteur multisegment par simple proximité de code.

| Frontière | Propriétaire de la décision | Réponse utile à Nora |
|---|---|---|
| Quelle information rechercher, quel outil mobiliser, quand conclure ? | Nora | Résultat et limites de l'outil |
| La lecture est-elle autorisée ? | Service propriétaire / Studio | Donnée réellement lue ou restriction explicite |
| La ressource est-elle admise ? | Studio | Moyen admis, refus, limite ou indisponibilité |
| Quel acte humain est applicable ? | Pilote + D6 | Référence et portée vérifiées, absence/conflit explicite |
| La cible/version/commande est-elle valide ? | Domaine propriétaire | Identité, état, motif de refus |
| L'effet a-t-il eu lieu ? | Domaine propriétaire | Résultat durable, preuve ou état inconnu |
| La conclusion est-elle suffisante pour l'intention ? | Nora | Nora exploite les observations sans double jugement intellectuel |

Interfaces à étudier en priorité : outil direct pour une lecture déjà admise ; sortie/outil structuré pour proposer un effet ; propriétaire seul décide de l'exécution selon contrat ; résultat réel réinjecté si nécessaire à la restitution. Préserver la qualification durable pré-effet, les dépendances, l'ownership, les commandes idempotentes, les révisions, la revalidation et les erreurs. Aucun transfert de contrôle à l'enfant. Une évolution vers des appels directs de services pour des effets serait un choix technique à arbitrer, pas une conséquence automatique d'Agents as Tools.

### 7.12 Conséquences de conception et reste à qualifier

**Principe proposé : autonomie maximale dans la lecture, le raisonnement et la production ; autonomie proportionnée pour les opérations internes déjà permises ; autorité strictement propriétaire pour les effets protégés.** La simplicité recherchée consiste à enlever les intermédiaires cognitifs redondants, pas à affaiblir les contrats métier ou à généraliser des validations humaines.

Le premier cas multi-agent à éprouver reste une mission en lecture seule, sans écriture de Journal, document, décision, contrat, tentative ou Git par l'enfant ; il retourne ses résultats à Nora qui conserve la responsabilité du tour. La capitalisation autonome D4 par Nora reste possible sous le contrat existant, distinctement de la délégation cognitive. Les consultations parallèles d'outils ne deviennent pas des mutations parallèles.

Cas d'acceptation transverses à conserver dans le futur contrat : lecture autorisée/refusée/révoquée sans permission fabriquée ; question simple et analyse complexe sans acte humain artificiel ; création projet explicite et idempotente ; capitalisation factuelle sans décision fictive ; révision et publication indépendantes ; transition sous GO applicable ; préparation DRAFT sans exécution ; mandat expiré ou condition de merge non prouvée ; résultat D8 distinct de l'acceptation ; réponse durable retrouvée sans double génération ; enfant empêché d'accéder à une autre portée ou de produire un effet non admis. Tests de dépendances D4→D5/D6 et effets partiels/incertains.

Restent à vérifier avant le gate d'architecture/construction : graphe exhaustif routes→services→contrats→tests, exposition effective des outils et sources par contexte, détail de chaque acte conversationnel et UI sous contrats courants, couverture des opérations non identifiées, comportement concurrent et preuve des refus/reprises. D1 et opérations hors parcours Nora n'ont pas fait l'objet d'un audit exhaustif de code. Aucun test ni LIVE exécuté. Les droits actuels des environnements ne sont pas observés. Cette passe est une **matrice fonctionnelle et technique candidate approfondie, DOCUMENTED**, non une matrice d'habilitation validée.

## 8. Cartographie native OpenAI et compatibilité

[Lockfile](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/package-lock.json#L2660-L2684) : @openai/agents, agents-core, agents-openai, agents-realtime résolus 0.21.0 ; dépendance openai ^7.2.0 déclarée par le package (ne pas confondre avec version transitive installée). Version locale non observée. Inspection du code public de la release SDK 0.21.0, commit de référence 304e436 : présence de primitives, pas preuve de compatibilité Next.

Sources publiques épinglées :
- [Agent.asTool](https://github.com/openai/openai-agents-js/blob/304e436/packages/agents-core/src/agent.ts#L752-L865) et [exécution enfant/annulation](https://github.com/openai/openai-agents-js/blob/304e436/packages/agents-core/src/agent.ts#L910-L1015).
- [Run options](https://github.com/openai/openai-agents-js/blob/304e436/packages/agents-core/src/run.ts#L455-L510), [ModelSettings](https://github.com/openai/openai-agents-js/blob/304e436/packages/agents-core/src/model.ts#L345-L400), [Session](https://github.com/openai/openai-agents-js/blob/304e436/packages/agents-core/src/memory/session.ts), [RunState](https://github.com/openai/openai-agents-js/blob/304e436/packages/agents-core/src/runState.ts), [Responses adapter](https://github.com/openai/openai-agents-js/blob/304e436/packages/agents-openai/src/openaiResponsesModel.ts).
- Guides officiels à revalider au moment du choix : [Agents SDK JS](https://openai.github.io/openai-agents-js/), [Responses API](https://platform.openai.com/docs/api-reference/responses), [conversation state](https://platform.openai.com/docs/guides/conversation-state), [background mode](https://platform.openai.com/docs/guides/background), [compaction](https://platform.openai.com/docs/guides/compaction).

| Primitive | État de connaissance | Potentiel / limites |
|---|---|---|
| Runner + function tools | Présent et utilisé | Nominal cognitif ; final output ne vaut pas réussite métier |
| Structured Outputs | Présent et utilisé | Contrats ciblés, validation syntaxique ; pas décision humaine |
| Agent.asTool() | Vérifié code release | Délégation facultative, entrée générée, résultat retour parent, configuration propre ; contexte partagé possible, sécurité à assurer |
| Handoffs | Présent SDK | Transfert de conduite ; non privilégié pour interlocutrice unique |
| parallelToolCalls | Vérifié ModelSettings | Émission de plusieurs appels ; concurrence effective et modèle compatibles à éprouver |
| Configuration modèle/effort/outils | Vérifiée SDK | Allocation différenciée sous admission ; pas d'optimiseur automatique |
| Session | Vérifiée interface | Historique runtime ; ne remplace pas Journal ni vérité métier |
| previousResponseId / conversationId | Vérifiés options | Continuité fournisseur ; droits, rétention, coût et changements de scope à qualifier |
| contextManagement / compaction | Vérifiée configuration | Contexte technique compacté, pas preuve métier ni gain garanti |
| RunState | Vérifiée classe et sérialisation | Reprise d'états supportés ; pas restauration universelle après crash |
| needsApproval / interruptions | Vérifiés SDK | Approbation technique, éventuellement alimentée par HumanDecision valide ; jamais source d'autorité |
| Streaming / AbortSignal | Vérifiés SDK | Activité et annulation ; résultat durable indépendant du flux |
| Responses background mode | Documenté au niveau API | Statut d'une réponse, pas de la mission complète ; rétention et récupération à qualifier |
| Responses multi-agent hébergé | Documenté en bêta lors de l'étude, non intégré | Outils/modèle mutualisés selon documentation étudiée ; frontières par enfant à vérifier |
| Agents API hébergée | Documentée en bêta lors de l'étude, non intégrée | Sessions et sous-agents ; restrictions sur function tools des enfants, MCP éventuel ; impact élevé |
| Guardrails / tracing / usages | Primitives natives et intégrations partielles | Compléter contrôles locaux sans remplacer autorité, filtrage de traces et attribution |

Privilégier comme hypothèse l'Agents SDK déjà utilisé ; pas de migration de stack ni upgrade présumé nécessaire. Les possibilités hébergées sont des alternatives à réexaminer sur documentation officielle à jour, pas des dépendances engagées. Vérifier le contrat réel de la frontière d'émission : elle filtre des champs, traite previous_response_id, scopes et usages, et distingue campagnes/nominal. Les paramètres SDK ne sont pas une preuve qu'ils arrivent intacts au fournisseur. Tester la concurrence des budgets mutables partagés, annulation des enfants, filiation, versions, garde d'egress et absence de fuite. Ne pas autoriser par défaut Conversations/Files/Vector Stores, stockage fournisseur ou traçage externe ; vérifier DATA-01 et permissions existantes. Changer les scopes/retentions exige arbitrage.

## 9. Architecture logique candidate : Nora conduit, Studio fournit

```mermaid
flowchart TD
 P[Pilote] <-->|intention et restitution| N[Nora : conduite cognitive native]
 N <-->|appels directs| T[Outils et services autorisés]
 N <-->|mission et résultat| A[Spécialistes cognitifs facultatifs]
 A <-->|lectures bornées| T
 T <-->|opérations et résultats| D[Domaines propriétaires D1–D9]
 S[Studio : admission, sécurité, exécution technique, reprise, observabilité] --- N
 S --- A
 S --- T
 D --> PG[(PostgreSQL : vérité applicative)]
 S --> PG
 P -->|acte applicable| D
```

Aucune séparation physique, microservice, table, queue ou nouveau moteur n'est imposé. Nora reste une intelligence principale, pas un routeur passif. Trois stratégies combinables : raisonnement direct, mobilisation directe d'outils, délégation cognitive. Studio n'impose pas de pipeline intellectuel. Les frontières techniques légitimes (admission, droits, contrat, limite réelle, état incertain) retournent observations/restrictions/erreurs exploitables par Nora. Le Pilote conserve la décision métier.

| Périmètre | Responsabilités |
|---|---|
| Nora | Compréhension, qualification sémantique, stratégie, sélection des outils, proposition d'allocation, interprétation, suffisance, décision de déléguer, consolidation et restitution |
| Spécialistes | Mission bornée, connaissances et résultats sourcés, contradictions et limites ; pas d'autorité indépendante ni de conversation parallèle imposée |
| Studio technique | Admission des moyens, exécution, confidentialité, isolation, scope, concurrence, persistance, reprise, annulation, observations, FinOps |
| Domaines propriétaires | Préconditions, états canoniques, autorité applicable, opérations, idempotence, preuves et résultat réel |
| Pilote | Intention, contraintes, arbitrages et autorisations |

Conduite et délégation ne doivent pas empêcher Nora d'approfondir elle-même une source. Une recherche ciblée peut exploiter un extrait probant ; un audit exhaustif doit prouver son périmètre. Une absence de données ou de permission doit être explicitée. Une réponse cognitive peut être terminée alors qu'un projet possède des questions ouvertes ou qu'une réalisation est bloquée. Un résultat durable doit rester récupérable indépendamment de la connexion initiale, sans relancer une génération déjà terminée.

### 9.1 Proposition de socle minimal — v0.3, soumise à arbitrage

Actualisation du 04/12/2026, Europe/Paris. Base documentaire `f71b3b9c0e473cf77d0624ca7e28f3fc00358cbc`, code inchangé `7391b90a`, main `d0544f44`. Morris a donné le GO de poursuite de la conception dans ce document. Les choix ci-dessous sont **PROPOSED — MORRIS ARBITRATION REQUIRED**, non une nouvelle décision normative. Mandat documentaire de mise à jour de ce seul fichier ; les contrats validés et la Roadmap restent inchangés.

**Résultat produit recherché :** le Pilote demande une analyse, un conseil, un document ou une opération en langage naturel ; Nora conduit le travail de façon autonome et proportionnée, utilise ses outils et peut déléguer des tâches indépendantes ; Studio fournit des services et garantit l'autorité, la sécurité, l'intégrité, la continuité et la réalité des effets. Le Pilote ne doit pas apprendre les mécanismes d'exécution ou relancer artificiellement un travail cognitif déjà engagé. La qualité cognitive est une condition d'acceptation, la performance un résultat à mesurer, la simplicité une exigence de conception.

Trois alternatives examinées à ce stade :

| Option | Principe | Appréciation |
|---|---|---|
| A — Conserver et optimiser le conducteur multisegment | Réduire les causes connues à l'intérieur des boucles actuelles | Risque de maintien des interdépendances et de nouveaux correctifs ; non recommandée comme cible par défaut |
| B — Conduite native, délégation adaptative et support technique Studio | Un Runner principal dans le nominal ; agents-en-outils facultatifs ; reprise/effets techniques séparés | **Recommandée à arbitrer** : réutilise le SDK et les propriétaires, vise le retrait des boucles cognitives redondantes |
| C — Migration vers une orchestration hébergée ou moteur propriétaire multi-agent | Nouveau runtime ou orchestration généralisée | Non privilégiée : changement de dépendances, de frontières et de persistance non justifié par les preuves actuelles |

L'option B n'est pas « augmenter maxTurns et supprimer les guards ». Elle ne présume pas non plus qu'un seul appel HTTP ou un seul run couvre toute mission. Elle conserve une seule conduite cognitive logique, avec frontières techniques et métier seulement lorsque nécessaires. Mono-agent direct et multi-agent adaptatif constituent deux modalités du **même** chemin nominal, pas deux architectures permanentes.

### 9.2 Architecture d'exécution et contrats entre responsabilités

```mermaid
flowchart TD
 P[Pilote] --> T[Commande de tour D3]
 T --> A[Contexte et admission Studio]
 A --> N[Nora : Runner Agents SDK]
 N <-->|consultation| O[Outils directs]
 N <-->|délégation facultative| C[Spécialistes Agents as Tools]
 C <-->|lecture bornée| O
 O --> D[Services propriétaires]
 D --> O
 N --> Q[Résultat cognitif et qualification utile]
 Q --> V[Validation structurelle et persistance pré-effet]
 V -->|si effet demandé et admissible| E[Coordination des effets existante]
 E --> D
 D -->|faits et état observés| E
 E --> R[Restitution durable]
 V -->|sans effet| R
 E -.->|si analyse nouvelle indispensable| N
 R --> P
 A --- F[Frontière fournisseur et enveloppe de ressources]
 N --- F
 C --- F
 D --> PG[(PostgreSQL Studio)]
 T --> PG
 R --> PG
```

Schéma de responsabilités et chemins conditionnels. D3 reste le domaine d'hébergement et de conduite Nora ; aucun nouveau microservice, bus, queue, table ou moteur imposé. L'admission initiale ne classe pas intellectuellement la demande. Les services retournent des faits, résultats, restrictions, limites et erreurs ; ils ne décident pas de la stratégie de recherche ni de la valeur cognitive marginale. La boucle native peut contenir plusieurs réponses modèle, appels d'outils et délégations. Les validations de format/identité et les effets ne sont pas un second moteur sémantique.

| Contrat logique | Entrée | Sortie / responsabilité |
|---|---|---|
| D3 technique → Nora | Message USER authentifié, contexte courant, contraintes explicites, ressources/outils admis, références utiles | Nora comprend et conduit ; pas de plan obligatoire généré par Studio |
| Nora → service | Opération identifiée, arguments bornés, cible/référence | Service vérifie scope et droit ; données/résultat réels, version, limite, erreur ; pas d'instruction intellectuelle imposée |
| Nora → spécialiste | Objectif local, données minimales autorisées, outils et ressources admis | Résultat sourcé et limites ; aucune autorité sur le parent ni mutation métier |
| Nora → propriétaire d'effet | Qualification canonique, opération et paramètres, dépendances/restrictions, source USER si applicable | Qualification durable avant effet ; contrôle du propriétaire, acte humain lorsque requis, résultat réel |
| D3 → Pilote | Réponse utile et état réel des productions/effets, références, limites | Restitution durable indépendamment du transport ; attente explicite uniquement si besoin réel |

Identité, scope, droits, politique et identifiants de corrélation sont résolus côté Studio, jamais fournis comme autorité par le modèle. Aucun nouveau catalogue de permissions parallèle. Les interfaces/types existants restent la base ; seules les modifications justifiées par les preuves seront spécifiées.

### 9.3 Conduite nominale : simplifier le conducteur, non perdre sa capacité

**Proposition :** faire de la boucle Runner native le chemin de travail nominal. Nora qualifie et agit dans le même travail logique ; elle choisit les lectures, approfondit, délègue si utile, interprète et restitue. Elle ne s'arrête pas à chaque étape pour fournir à Studio une appréciation de progression à faire valider. Les contrôles techniques du fournisseur et des outils continuent à s'appliquer à chaque effet réel. Une limite véritable arrête ou suspend honnêtement l'exécution, sans inventer une question au Pilote.

AS-IS confirmé : [nora-adapter.ts L1401–1530](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts#L1401-L1530) instancie Agent avec modèle/effort admis, outils, outputType puis run non-stream sous maxTurns et AbortSignal. [run-nora-cognitive-turn.ts L1980–2020](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts#L1980-L2020) combine frontière technique, openDiscoveredWeb et semanticContinueWork ; la boucle externe peut relancer une génération. La logique terminale séparée peut retenir OPEN si la disposition COMPLETE contredit des informations nécessaires. L'incident Equipéo montre un désalignement réel ; il ne prouve pas que toutes les gardes ni toutes les frontières de segments sont inutiles.

| Mécanisme actuel | Disposition cible proposée | Exit conditionnel |
|---|---|---|
| Probe initial de rattachement | Intégrer le rattachement sémantique à la conduite nominale si possible ; vérification d'identité propriétaire | Reprise de sujet, nouveau sujet, sas/projet et plusieurs travaux distincts prouvés sans génération de classification obligatoire |
| Segmentation intellectuelle systématique | Retirer du nominal ; conserver frontières techniques nécessaires | Qualité, production longue, ressources et reprises démontrées |
| Reconduction automatique du conducteur | Retirer la reconduction d'une boucle cognitive ; une seule gestion des frontières réelles | Pas de remise à zéro des budgets, pas d'abandon silencieux, reprise démontrée |
| Empreinte de progrès sémantique, réinjection systématique de travail restant | Retrait proposé ; conserver observation factuelle et protection contre dérive technique | Pas de répétitions injustifiées, questions et preuves conservées, exhaustivité honnête |
| Consolidation et résolution terminale | Simplifier, enregistrer le résultat cognitif de Nora et vérifier les invariants d'état ; aucun nouveau jugement intellectuel | Contradictions de sortie traitées explicitement, pas de faux COMPLETE/OPEN actif |
| Checkpoint / lease / fence / CAS / idempotence | Préserver le besoin, réduire le payload et le nombre de points au nécessaire | Perte de transport, concurrence, restart, génération tardive, effets non dupliqués |
| Coordination déterministe d'effets | Conserver les mécanismes propriétaires applicables | Dépendances d'effets et relecture réelle maintenues |

Le conducteur devient un support technique de l'exécution et de la reprise, éventuellement réduit à des fonctions des composants existants. Pas de nouveau conducteur cognitif à côté de l'ancien. Aucun retrait avant preuve et GO ; pas de fallback silencieux vers l'ancien chemin. Garder les validations des engagements explicitement demandés (couverture exhaustive, production intégrale), et exposer leur non-satisfaction comme limite factuelle ou anomalie de contrat. Ne pas transformer une validation en relance intellectuelle automatique ni ignorer une contradiction réelle. Si sortie structurellement invalide : correction de format bornée selon politique à définir ou état d'échec explicite, jamais invention d'un résultat ou effet.

### 9.4 Qualification et restitution : contrat proportionné

Conserver la compréhension sémantique canonique de Nora et les principes SEM. Le mécanisme de sortie structurée existe ; il n'y a pas de raison démontrée de le remplacer par une deuxième classification. Pour le premier socle, conserver la compatibilité de l'enveloppe validée, des intents et des sorties consommateurs. Réduire ensuite les champs effectivement devenus inutiles, après inventaire et preuve ; préférer des informations optionnelles/contextuelles, sans multiplier des schémas ou un appel de routage par type de demande.

| Demande | Contrat utile |
|---|---|
| Conversation simple | Réponse naturelle ; qualification minimale sans état d'investigation artificiel |
| Investigation | Résultat cognitif, références et limites ; couverture demandée et questions déterminantes si applicables |
| Production longue | Contenu intégral distinct de la réponse conversationnelle, versions et propriétaire D4/D7 |
| Opération interne admise | Proposition typée, résultat propriétaire vérifié et corrélé ; pas d'autorisation humaine systématique |
| Effet soumis à mandat | Intent et paramètres, restrictions, dépendances, cible et acte applicable ; qualification durable pré-effet |
| Attente ou limite | Cause réelle (information/décision requise, limite technique, accès refusé, résultat inconnu) et suite utile |

Les modes EXPLAIN / EXPLORE / PREPARE / REQUEST_EFFECT gardent leur sens ; ne pas leur donner une sémantique de permission universelle. En particulier, DRAFT et capitalisation sont des mutations internes encadrées, distinctes d'une autorisation d'exécution. Conserver la possibilité D4 de capitaliser sans confirmation rituelle et D7 de préparer une proposition durable sans lancer Cursor. Respecter les décisions SEM complémentaires, dont outputType + Zod privilégié et qualification durable avant effet. Aucun nouveau format public ou changement de schéma adopté ici.

Nominal sans effet : résultat final du Runner → validation de la structure utile → persistance et restitution. Avec effet : résultat/qualification → contrôle/écriture pré-effet → propriétaire → restitution des faits ; une nouvelle étape Nora seulement si elle doit réellement interpréter ces faits, élaborer la suite ou produire un résultat dépendant. Ne pas réappeler le modèle systématiquement pour annoncer un effet déterministe. Aucun changement de la frontière des mutations à l'intérieur du Runner ni remplacement des propriétaires par des outils mutatifs autonomes proposé pour le premier socle.

### 9.5 Allocation cognitive : choix Nora, admission Studio

Proposition : conserver le modèle/effort initial actuellement admis (Luna medium v0.2) jusqu'à arbitrage séparé. Nora peut décider de mobiliser les outils ou spécialistes disponibles ; elle peut proposer une ressource différente si le besoin le justifie. Studio admet ou refuse cette ressource et applique les limites, sans reclasser l'intention. Un spécialiste peut disposer d'une configuration modèle/effort propre via Agent.asTool ; ce n'est pas une preuve d'allocation optimale et aucune affectation Luna/Terra/Sol par spécialité n'est décidée.

| Situation | Comportement candidat |
|---|---|
| Demande ordinaire | Démarrage direct avec ressource admise, aucune classification préalable obligatoire |
| Besoin d'une consultation | Appels directs, parallélisme si opérations indépendantes et compatibilité vérifiée |
| Besoin d'expertise ou contexte isolé | Nora délègue à une capacité spécialisée admise |
| Ressource parent inadaptée | Nora propose une adaptation ; étudier primitive SDK sûre ou frontière technique explicite avec reprise de contexte ; pas de changement arbitraire en cours de run |
| Refus/indisponibilité/limite réelle | Retour explicite ; Nora adapte dans le périmètre restant ou restitue limite ; pas de substitution silencieuse |

**Point de faisabilité critique :** maxTurns actuel (2/8/8 selon profils) est lié au découpage ; le retirer du chemin multisegment sans requalifier le nominal pourrait interrompre des demandes légitimes. Ne pas supprimer ni augmenter ce paramètre aveuglément. Instruire compatibilité et calibration avec le SDK exact, l'usage des outils, la limite de restitution, et la frontière d'émission réelle. Examiner la suppression des profils si leur valeur résiduelle est couverte par un contrat de ressources plus simple. Les limites globales historiques 1M réévaluation / 2M administration / 120 segments restent références de l'existant jusqu'à arbitrage ; une éventuelle suppression de segmentation nécessite redéfinir la protection équivalente, pas convertir 120 segments en un nombre fictivement équivalent de requêtes. Les budgets parent/enfants doivent rester cumulés ; pas de réinitialisation par délégation ou reprise. Conserver réserve de restitution utile ou mécanisme équivalent démontré.

### 9.6 Multi-agent minimal : Agents as Tools

Architecture recommandée : manager pattern natif du SDK verrouillé, Nora reste agent principal ; spécialistes appelables comme outils, sans handoff de la conversation. La décision de déléguer est cognitive, non un routeur Studio. Les outils directs restent disponibles pour Nora. Première qualification : **un ensemble minimal de spécialistes read-only**, sans nombre de branches obligatoire ni catalogue par D1–D9. Choisir les spécialisations sur un cas de valeur réel ; par exemple investigation de sources indépendantes et analyse critique, sans présumer deux agents permanents nécessaires.

Contrat logique de mission (candidat, sans nouveau registre durable ou schéma physique imposé) :

| Élément | Nécessité |
|---|---|
| Mission | Objectif local clair, résultat attendu et limites de portée |
| Contexte | Extraits et références nécessaires uniquement ; pas de copie systématique du Journal ou historique |
| Scope technique | Identité parent et enfant, droits résolus par Studio, outils admis, frontière de données |
| Ressource | Modèle/effort admis, concurrence et enveloppe partagée |
| Résultat | Constats et conclusions attribuables, références exactes et couverture, contradictions, limites et état d'exécution |

Le texte généré par Nora ne définit pas les droits de l'enfant. Le SDK peut partager un RunContext ; `Agent.asTool()` n'est pas un sandbox. Restreindre effectivement l'exposition des outils et les données par invocation, sans contexte parent implicite excessif. Un enfant n'écrit pas le Journal ou un document, n'enregistre pas de décision, ne crée pas de contrat/tentative et ne mutile pas un dépôt dans cette première qualification. Il ne dispose pas d'outils d'auto-délégation récursive par défaut. Nora peut demander une capitalisation selon D4 à partir d'un résultat enfant vérifié.

Concurrence : exploiter les appels parallèles natifs d'outils avant de créer des spécialistes pour de simples lectures. Les missions indépendantes peuvent être parallélisées via les appels d'agents-en-outils si le Runner et les modèles le permettent réellement ; vérifier l'isolation du contexte, les réservations concurrentes, l'annulation parent/enfants, les erreurs partielles et la déduplication des usages. Les opérations dépendantes ou mutatives conservent leur séquencement propriétaire. Une branche échouée donne un résultat partiel/erreur explicite ; Nora apprécie l'impact, ne fabrique pas une réponse d'enfant. Pas d'annulation fictive d'un appel déjà parti.

Le service WEB direct actuel reste inchangé dans son principe et ses protections ; aucune réintroduction de l'agent WEB imbriqué historique. Toute nouvelle délégation contenant de la recherche publique nécessite une qualification spécifique egress et séparation privé/public avant autorisation. Le premier cas proposé est interne/Git read-only, car la valeur du parallélisme cognitif peut y être comparée sans coupler le changement à la recherche publique.

### 9.7 Continuité et persistance : sélectionner le minimum natif

**Recommandation :** conserver la persistance métier PostgreSQL unique, les identités de conversation/tour/travail, les résultats et les états de propriétaires existants. Ne pas supprimer cognitiveWorks ni imposer un nouveau modèle de données avant inventaire des consommateurs, notamment D7. Étudier une représentation minimale pour les tours simples, sans modifier aujourd'hui le schéma ni l'identité des travaux. La cognition n'a pas besoin d'enregistrer un état intellectuel exhaustif à chaque génération.

| Niveau de continuité | Choix candidat de premier socle |
|---|---|
| Pendant un run nominal | Historique d'exécution géré par le SDK ; pas de reconstruction propriétaire inter-segments sans frontière réelle |
| Entre tours | Historique, contexte projet et Journal D4 actuels, consultation progressive ; réutiliser les mécanismes existants |
| Travail interrompu/repris | État durable minimal et résultat partiel utile, revalidation de droits/versions/ownership ; évaluer RunState pour interruptions effectivement supportées |
| Optimisation de contexte | Ne pas activer simultanément Session, chaining, Conversations et compaction ; sélectionner une primitive seulement si besoin et bénéfice démontrés |
| Réponse déjà terminée | Relecture de la commande et du résultat durable Studio, sans nouvel appel Nora |

Primitives indispensables au socle proposé : Runner, outils directs, sortie structurée compatible, AbortSignal, observation/admission existantes. Agents as Tools et parallélisme entrent dans la cible mais leur activation reste conditionnée à la qualification. **Session, previousResponseId, compaction, RunState, approvals SDK et streaming de réponse ne sont pas des prérequis cumulatifs.** RunState peut fournir une reprise technique d'états supportés, pas une promesse de reprise universelle après crash. La continuité fournisseur est déjà présente mais off par défaut ([planProviderContinuity L59–155](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/domains/conversation/provider-response-continuity.ts#L59-L155)). Ne pas l'activer sans preuve, compatibilité, politique de rétention et scope. Les tokens historiques restent facturables. Le contexte compacté n'est ni preuve inspectable ni connaissance canonique. Le filtrage des paramètres du compteur de tokens (provider-emission-frontier.ts L805–850) concerne le payload de comptage, pas une preuve de rejet de tous ces champs dans la requête Responses create ; vérifier le wire réel et les campagnes.

Checkpoints : identité, scope, révision, cause technique ou attente réelle, résultats/propositions déjà établis et références nécessaires, sources/version/couverture, production partielle utile, consommations et état d'effets ; pas de stockage de chaînes privées de raisonnement ni de copie intégrale non nécessaire. Ne pas créer un second registre de vérité fournisseur. Aucun pivot de persistance, changement de rétention ou activation de service externe autorisé.

### 9.8 États, interruptions et restitution durable

Ne pas fusionner le statut de transport, le statut d'un tour, la conduite cognitive, la production, la readiness et l'autorité. Ne pas non plus multiplier les états pour chaque combinaison. Utiliser les états propriétaires existants et clarifier leur signification ; aucun nouvel enum adopté ici.

| Situation | Vérité à conserver | Comportement attendu |
|---|---|---|
| Réponse finale suffisante, aucun effet | Tour terminal, résultat durable ; travail terminé si objectif atteint | Restituer, même si d'autres sujets projet restent ouverts |
| Réponse utile, investigation explicitement partielle | Résultat et limites ; travail non terminé si objectif restant réel | Ne pas annoncer exhaustivité ou activité sans exécuteur |
| Question métier déterminante | Attente de l'information/décision réelle | Nora formule la question nécessaire, pas de question technique artificielle |
| Limite technique / annulation | Cause et travail éventuellement reprenable | Reprendre uniquement dans enveloppe et droits valides ; pas de nouvel effet sur interruption |
| Contrat non prêt ou effet refusé | Cognition peut être achevée ; readiness/effet distinct | Expliquer obstacle, ne pas prolonger artificiellement la réflexion |
| Effet incertain | État propriétaire UNKNOWN et identité stable | Réconcilier avant toute réémission ; pas de succès ni rollback fictif |
| Résultat serveur terminal, ACK navigateur perdu | Résultat persisté et corrélation du tour | Récupération en lecture, aucune nouvelle génération |

AS-IS : [reconcilePending, page projet L2173–2290](https://github.com/mcleland147/sfia-workspace/blob/7391b90ae93b25e12daae7383029458054b1a7f4/projects/sfia-studio-next/web/src/app/projects/%5BprojectId%5D/page.tsx#L2173-L2290) possède déjà lecture commande métier, lecture D3 par clé, snapshot et fallback POST de même clé. Le fallback n'est pas une garantie universelle de lecture seule ; la priorité est de qualifier la récupération du résultat réellement persistant, les cas où lookup échoue et les états métier encore inconnus. Préserver la protection de pending effet ; l'activité de Nora ne doit pas bloquer à tort les travaux indépendants ni simuler un exécuteur actif. Pas de nouvelle infrastructure de jobs décidée. Si la connexion initiale peut annuler une exécution qui devrait survivre, qualifier cette frontière et la solution la plus simple sur le runtime existant ; ne pas promettre que le background mode Responses couvre une mission SDK composée de plusieurs appels et outils.

### 9.9 Trajectoire de transformation proposée et arbitrages

Concevoir le modèle cible dans son ensemble (cognition, délégation, outils, autorité, continuité), puis construire avec des frontières de preuve réelles. Deux résultats de construction potentiels au sein de ML5, **sans mandats ouverts ni découpage final validé** : (i) nominal natif autonome et résultat durable, parité avec parcours utiles ; (ii) délégation adaptative et parallélisme qualifiés sur cette même base. Si les interfaces et risques le permettent, intégrer dans un macro-lot cohérent avec gate de référence mono-agent avant activation du multi-agent. La frontière est une nécessité de comparaison, pas une invitation à des micro-cycles ou POC isolés. Pas de quatrième correctif empirique au contrat d'efficience avant arbitrage.

| Arbitrage à soumettre à Morris | Recommandation |
|---|---|
| Conduite nominale | Option B : Runner natif principal, retrait conditionnel des boucles intellectuelles propriétaires |
| Qualification | Conserver SEM et outputType compatible, alléger les seules données inutiles après audit consommateurs |
| Allocation | Défaut actuel conservé ; proposition cognitive distincte de l'admission ; adaptation parent/enfants à qualifier, profils et limites locales réexaminés |
| Délégation | Agents as Tools adaptatif, première mission interne/Git read-only, pas de Handoffs nominal ni multi-agent systématique |
| Outils et effets | Réutiliser services existants ; lectures directes/parallèles, qualification pré-effet et coordination propriétaire préservées |
| Continuité | PostgreSQL unique, identités existantes, natif pendant le run ; primitives supplémentaires uniquement sur besoin démontré |
| Restitution | Résultat durable récupérable indépendamment de la connexion ; vérifier récupération existante avant nouvelle infrastructure |

Ces sept arbitrages ne sont pas des décisions acquises. Leur validation en contenu peut autoriser la finalisation d'un contrat d'architecture, pas une migration, suppression, changement de politique, promotion ou mandat Cursor implicite. Écarts avec la conception multisegment et le contrat v1.0 à traiter explicitement sous gate D2. Préserver SEM, DATA-01, ENV-01, autorité, nommage et source unique. WEB actuel et acquis FinOps ne sont pas remis en chantier par inertie.

Avant gate technique : compléter le graphe réel des consommateurs des mécanismes à retirer, routes sas/projet/realization, contrats D4/D7/D8, effets D5/D6/D9, tests de reprise/persistance et frontières d'émission ; vérifier SDK installé et configuration admissible. Baseline code/conditions identiques, corpus utile couvrant demandes simples, D4/Git, investigation ciblée/exhaustive, qualité documentaire, multi-intentions, cas de refus, réponse perdue et concurrence. Mesurer résultat final réellement accessible, exactitude/profondeur/provenance, latence murale bout en bout, consommation parent+enfants, nombre de réinjections et appels, erreurs, coût partiel/inconnu ; ne pas assimiler benchmark substitué à LIVE. Évaluer la synthèse Equipéo persistée avant toute conclusion sur sa qualité ; aucun nouveau LIVE sans GO. Une simplification n'est reçue que si elle préserve les garanties et la qualité, démontre l'amélioration recherchée et retire effectivement les mécanismes devenus redondants. Si un mécanisme est encore nécessaire, le maintenir de manière explicitement justifiée plutôt que forcer sa suppression.

**Gate proposé suivant :** arbitrage Morris des sept choix, puis conception détaillée des contrats réellement affectés et stratégie de transformation/test consolidée. Pas de code ni de Cursor à ce stade. R5 IN PROGRESS / ML5 OPEN / N03 ON HOLD.

## 10. Délégation adaptative et parallélisme

Orientation de conception convenue : intégrer la possibilité multi-agent dès la conception, sans obligation de délégation ni catalogue permanent par domaine. Préférer Agents as Tools à Handoffs pour conserver Nora comme interlocutrice et autorité cognitive globale. Un service technique n'est pas un agent. Le mono-agent natif simplifié reste référence de comparaison ; délégation adaptative proposée à terme ; multi-agent systématique et orchestrateur propriétaire non privilégiés.

Familles candidates, non agents décidés :

| Travail | Direct | Délégation si valeur démontrée |
|---|---|---|
| Lecture interne / Git | Lire un document ou fichier | Explorer un corpus ou une architecture transverse |
| WEB | Recherche précise | Investigation multi-sources complexe ; ne pas rétablir l'ancien agent imbriqué |
| Analyse spécialisée | Expliquer, comparer brièvement | Risques, dépendances, sécurité, scénarios indépendants |
| Challenge / preuves | Lire une preuve | Revue critique indépendante ; D8 conserve validation opposable |
| Production | Nora rédige | Parties indépendantes d'un document, sans incohérence ni perte d'intégralité |

Une mission enfant minimale pourrait comporter objectif borné, contexte strictement nécessaire, périmètre admis, outils, ressource autorisée, limites et résultat attendu ; résultat : constats/conclusions, références vérifiables, limites/contradictions et statut réel. Contrat exact à concevoir, pas nouveau schéma imposé. Pas de délégation récursive, cascade ou agent permanent par défaut ; toute extension nécessite valeur et preuve. Limites de concurrence et enveloppe cumulée parent/enfants sans remise à zéro ; mêmes restrictions de données et droits. Les missions indépendantes peuvent être exécutées en parallèle ; les opérations dépendantes ou avec effets suivent les contrats propriétaires. Un spécialiste ne prend pas de HumanDecision, ne modifie pas une ressource en dehors du mandat et ne décide pas la suffisance globale.

Exemple : comparer architecture Git et exigences internes, puis analyser les risques. Nora peut lancer des lectures parallèles ou déléguer deux investigations indépendantes, confronter les résultats et produire une trajectoire argumentée. Le parallélisme n'est pas une garantie de réduction de durée ou de coût : gain seulement si temps économisé > coordination et contention, qualité comparable. Aucun chiffre de gain retenu.

## 11. Matrice de transformation candidate

| Mécanisme | Orientation | Dépendance / condition de sortie |
|---|---|---|
| Compréhension et qualification sémantique | CONSERVER / SIMPLIFIER | Préserver SEM, multi-intentions, négations, contrats d'effet |
| Boucle native Runner | EXPLOITER davantage | Frontière d'émission, modèles/outils, erreurs et limites qualifiés |
| Conducteur multisegment | RÉATTRIBUER / SIMPLIFIER | Nominal autonome, reprise réelle et production intégrale prouvées |
| Reconduction du conducteur | SUPPRIMER À ÉTUDIER | Alternatives natives et reprise technique démontrées |
| Empreinte de progression | SUPPRIMER À ÉTUDIER | Anti-dérive technique et absence de boucle sans progrès prouvées |
| Fusion des acquis | SIMPLIFIER | Observations factuelles distinctes des jugements ; provenance conservée |
| Travail restant et consignes réinjectées | SUPPRIMER À ÉTUDIER | Continuité utile et questions déterminantes préservées |
| Suffisance et terminaison cognitive | RÉATTRIBUER / SIMPLIFIER | Une autorité cognitive ; cohérence état et restitution, pas faux COMPLETE |
| Readiness contractuelle | CONSERVER / DÉCOUPLER | Contrats et autorités D7/D6, filiation, restrictions et fingerprint |
| Profils simple/analyse/investigation | SUPPRIMER À ÉTUDIER | Valeur résiduelle des limites/efforts et non-régression |
| Allocation modèle/effort | SIMPLIFIER | Proposition/admission, refus explicite, pas de changement arbitraire |
| Outils et exposition | SIMPLIFIER | Droits par opération, pas de perte de capacités utiles |
| Parallélisme | EXPLOITER | Concurrence et budgets partagés sûrs |
| Délégation adaptative | CONCEVOIR | Comparaison mono-agent, résultat sourcé, enfants bornés |
| Contexte initial/continuation | REMPLACER partiellement À ÉTUDIER | Sessions, chaining, compaction, rétention, données et qualité |
| Checkpoints et travail durable | SIMPLIFIER | RunState si compatible, reprise/revalidation et filiation |
| Lease/fencing/CAS/idempotence | CONSERVER invariants | Pas de double propriétaire ni effet répété, générations tardives rejetées |
| Production documentaire et contrats | CONSERVER capacité | Contenu intégral, révisions, reprise et preuve |
| Observations/FinOps | CONSERVER acquis | Filiation parent/enfants, inconnues visibles ; pas de refonte globale |
| Restitution durable | SIMPLIFIER | Récupération du résultat existant sans double génération ; transport à qualifier |
| D4, HumanDecision, effets, preuves | CONSERVER | Vérité métier et autorité non transférées au fournisseur |

Pour chaque retrait/remplacement : cartographier consommateurs (API, données, UI, sécurité, contrats, tests), définir équivalence/valeur et preuve, transition minimale et rollback borné, puis suppression effective de la voie remplacée après GO. Pas de chemins concurrents permanents, fallback silencieux, migrations de confort ou dette sans exit. Une simplification n'est pas forcément un nouveau composant. Nommage par responsabilité durable.

## 12. Risques, qualification et trajectoire proposée

| Risque | Invariant / preuve nécessaire |
|---|---|
| Perte de qualité par contexte tronqué ou délégation pauvre | Comparaison même intention/corpus, contradictions, références, limites, qualité finale évaluée par Pilote |
| Surcoût/latence multi-agent | Mesure par travail, temps de bout en bout, appels, tokens cumulés/max, coût connu/inconnu, coordination ; comparaison direct/parallèle/délégué |
| Fuite privée vers WEB ou enfant | Minimisation, egress, autorité par source, tests négatifs et scopes ; pas de données sensibles dans traces |
| Dépassement de ressources concurrent | Réservations/admission et annulation parent/enfants ; observations réconciliables |
| Faux état COMPLETE ou OPEN résiduel | Distinction technique/cognitive/métier ; récupération durable et état conforme |
| Réexécution d'effet ou perte de filiation | Idempotence, fencing, CAS, reprise et requalification ; refus d'autorité, générations tardives |
| Régression D4/D5/D6/D7/D8/D9 | Parcours intégrés, qualification négative/positive/multi-intentions, documents complets, contrat et autorisations |
| Migration de contexte fournisseur non maîtrisée | DATA-01, rétention, scope, révocation, compatibilité native, fallback sûr ou suspension honnête |
| Complexité déplacée vers multi-agent | Un moteur, moins de règles/états propriétaires ; pas de catalogue systématique ni nouveau bus par défaut |

Qualification proposée, à détailler avant construction : baseline reproductible sur même code/configuration/corpus, conversation simple, consultation interne, investigation Git ciblée et exhaustive, recherche externe proportionnée, analyse transverse, sources contradictoires, production longue, préparation Cursor, effet autorisé/refusé, interruption/reprise/annulation et concurrence. Mesurer délai première restitution utile et réponse finale durable, qualité/complétude/provenance, charge/consommation cumulées et maintenance (mécanismes retirés, pas seul nombre de lignes). Séparer tests déterministes, navigateur et LIVE/REAL. Les objectifs historiques WEB ciblé 120 s et Git approfondi 360 s à qualité comparable restent indicatifs, non quotas/SLA et non preuve. Pas de gain chiffré annoncé.

Trajectoire candidate au sein de ML5, pas de cycles documentaires indépendants :
1. Compléter cartographie et frontières par opération (première matrice approfondie v0.2 ; lacunes techniques §7.12 à lever proportionnellement avant gate).
2. Concevoir et arbitrer le socle minimal (proposition v0.3 §§9.1–9.9), sélectionner les primitives nécessaires seulement ; qualifier compatibilité et blast radius.
3. Construire, si GO, un nominal natif simplifié avec preuves intégrées et non-régression. Démontrer une référence mono-agent, sans abandonner les invariants de continuité.
4. Introduire, si GO et valeur, une délégation bornée read-only et comparer à la référence ; étendre seulement après preuve.
5. Qualification intégrée et exit des mécanismes remplacés sous gates distincts ; alignement Roadmap, architecture, contrats, tests et delivery dans les lots concernés. Pas d'adoption anticipée.

Les étapes décrivent des résultats et gates candidats, pas des mandats Cursor ni une décision de découpage définitive. Arbitrage d'architecture Morris préalable à toute transformation structurelle ; contrat SFIA v2.6 sous Git pour D3 ; autorisation distincte pour code, environnement, Git et promotion. Préserver la trajectoire ML5/R6, N03 reste suspendu.

## 13. Points ouverts et prochaines décisions

| Sujet | État |
|---|---|
| Cartographie des composants D3, capacités, outils, primitives SDK | Première passe approfondie statique DOCUMENTED |
| Matrice droits/opérations D1–D9 | Approfondie v0.2, DOCUMENTED ; contrôles et opérations non inspectés exhaustivement §7.12 |
| Consommateurs, routes et graphe d'appels, couverture des tests | À compléter avant gate technique, ciblés sur les mécanismes retenus |
| Capacités réellement inutiles / doublons historiques | Candidats seulement, inventaire et preuve de retrait à faire |
| SDK local et paramètres réellement émis | NON OBSERVÉ ; compatibilité à qualifier |
| Primitives retenues (Runner, Session, chaining, compaction, RunState, approvals, streaming) | À sélectionner ; ne pas toutes intégrer par principe |
| Topologie de délégation et contrat de mission enfant | À arbitrer |
| Allocation cognitive et frontières de reprise | À concevoir sans changer budgets/configuration par défaut |
| Séparation readiness / travail / état terminal | À concevoir avec D7, D6, D8 et preuves |
| Persistance, rétention et migrations éventuelles | Aucun pivot autorisé |
| Performance et qualité comparatives | NON MESURÉES ; pas de LIVE nouveau |
| Architecture cible minimale | Proposition v0.3 §§9.1–9.9 — MORRIS ARBITRATION REQUIRED |
| Stratégie de transformation et contrats détaillés | À consolider après arbitrages et qualification de faisabilité |

Limites : lectures Git ciblées, pas de graphe exhaustif, tests non exécutés, état local et runtime non observés directement ; pas d'inspection visuelle des PNG fondateurs ; pas de réception de la qualité de la synthèse Equipéo. Les anciennes études de convergence sont des sources de capitalisation, pas des autorisations actuelles. Les liens externes documentaires et compatibilités API devront être revérifiés avant choix technique.

**Prochaine contribution : revue et arbitrage Morris des sept choix du socle cible minimal (§9.9), puis conception détaillée des contrats affectés et stratégie de transformation/qualification dans ce même document.** Compléter les preuves et inventaires nécessaires avant le gate technique. Aucun changement de baseline, de gouvernance ni de produit ne résulte de la publication de cette version.
