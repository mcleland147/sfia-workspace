# SFIA Studio Next — Conception de la conduite cognitive et de la délégation

| Champ | Valeur |
|---|---|
| Version | v0.1 — 3 décembre 2026 (Europe/Paris) |
| Statut | **DOCUMENTED / CANDIDATE — CONCEPTION IN PROGRESS** ; cartographies statiques partielles, pas VALIDATED SPEC |
| Périmètre | SFIA Studio Next exclusivement ; R5 / ML5, convergence OpenAI–Studio et efficience cognitive |
| Autorité | Morris arbitre produit, architecture, gouvernance et Git ; le Pilote exerce HumanDecision dans le produit |
| Base documentaire distante | `fix/next-cognitive-investigation-efficiency@e6c20db25bddeefe8f3bfd7f73e02adc427bb137` |
| Base main | `d0544f44d8d9676dbe04682948f6daf90ec3a6a7` ; candidat non mergé, 18 commits en avance avant publication |
| Code de référence | `7391b90ae93b25e12daae7383029458054b1a7f4` ; aucun changement de code dans ce document |
| Diagnostic causal | [Handoff FULL 7e4cdd3c](https://github.com/mcleland147/sfia-workspace/blob/7e4cdd3c742b1ec4f0e18a347f95dc22408498a6/sfia-review-handoff/latest-chatgpt-review.md) |
| Mandat | Morris, conversation du 03/12 : commencer le document de conception directement sur Git et reprendre les cartographies et orientations convenues. Contribution documentaire non normative, création de ce seul fichier sur la branche candidate ; chemin retenu par ChatGPT dans le dossier de convergence existant. Aucun changement de contrat, décision, roadmap, code, DB, CI ou environnement ; pas de PR, merge, promotion, suppression ou GO construction. |
| État | R5 IN PROGRESS / ML5 OPEN / N03 ON HOLD / R6 NOT STARTED / NO RELEASE / NOT ADOPTED |

## 1. Objet, statut et références

Ce document unique consolide les échanges de conception et les trois passes de cartographie (AS-IS transverse, D3 approfondi, primitives OpenAI). Il constitue le support évolutif de la réflexion, pas une nouvelle norme ni un contrat d'exécution. Il distingue les orientations exprimées ou convenues en conversation, les observations Git et les hypothèses à arbitrer. L'accord pour documenter n'est pas une validation anticipée de l'architecture cible.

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

Travail restant : matrice exhaustive par opération (lecture directe, préparation sans effet, préparation durable, demande d'effet, acte humain, restriction, réponse propriétaire, reprise/idempotence, tests). Les agents enfants ne peuvent obtenir plus de droits que l'enveloppe autorisée du parent. Première délégation candidate en lecture seule ; aucun effet métier délégué par défaut.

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
1. Compléter cartographie et frontières par opération (prochaine capacité de conception).
2. Concevoir et arbitrer le socle minimal, sélectionner les primitives nécessaires seulement ; qualifier compatibilité et blast radius.
3. Construire, si GO, un nominal natif simplifié avec preuves intégrées et non-régression. Démontrer une référence mono-agent, sans abandonner les invariants de continuité.
4. Introduire, si GO et valeur, une délégation bornée read-only et comparer à la référence ; étendre seulement après preuve.
5. Qualification intégrée et exit des mécanismes remplacés sous gates distincts ; alignement Roadmap, architecture, contrats, tests et delivery dans les lots concernés. Pas d'adoption anticipée.

Les étapes décrivent des résultats et gates candidats, pas des mandats Cursor ni une décision de découpage définitive. Arbitrage d'architecture Morris préalable à toute transformation structurelle ; contrat SFIA v2.6 sous Git pour D3 ; autorisation distincte pour code, environnement, Git et promotion. Préserver la trajectoire ML5/R6, N03 reste suspendu.

## 13. Points ouverts et prochaines décisions

| Sujet | État |
|---|---|
| Cartographie des composants D3, capacités, outils, primitives SDK | Première passe approfondie statique DOCUMENTED |
| Matrice détaillée droits/opérations D1–D9, consommateurs et graphe d'appels | À compléter avant cible détaillée ; prochaine étape |
| Capacités réellement inutiles / doublons historiques | Candidats seulement, inventaire et preuve de retrait à faire |
| SDK local et paramètres réellement émis | NON OBSERVÉ ; compatibilité à qualifier |
| Primitives retenues (Runner, Session, chaining, compaction, RunState, approvals, streaming) | À sélectionner ; ne pas toutes intégrer par principe |
| Topologie de délégation et contrat de mission enfant | À arbitrer |
| Allocation cognitive et frontières de reprise | À concevoir sans changer budgets/configuration par défaut |
| Séparation readiness / travail / état terminal | À concevoir avec D7, D6, D8 et preuves |
| Persistance, rétention et migrations éventuelles | Aucun pivot autorisé |
| Performance et qualité comparatives | NON MESURÉES ; pas de LIVE nouveau |
| Architecture cible et stratégie de transformation | CANDIDATE — MORRIS ARBITRATION REQUIRED |

Limites : lectures Git ciblées, pas de graphe exhaustif, tests non exécutés, état local et runtime non observés directement ; pas d'inspection visuelle des PNG fondateurs ; pas de réception de la qualité de la synthèse Equipéo. Les anciennes études de convergence sont des sources de capitalisation, pas des autorisations actuelles. Les liens externes documentaires et compatibilités API devront être revérifiés avant choix technique.

**Prochaine contribution : compléter dans ce même document la matrice des capacités et droits applicatifs D1–D9, puis instruire les arbitrages du socle cible minimal.** Aucun changement de baseline, de gouvernance ni de produit ne résulte de la publication de cette version.
