# SFIA Studio Next — Rapport de qualification N05 : préparation gouvernée d'une réalisation technique

| Champ | Valeur |
|---|---|
| Date | 6 décembre 2026 (Europe/Paris) |
| Statut | DOCUMENTED — N05 IN PROGRESS, préparation et inspection favorables avec réserves, READY non observé à ce checkpoint |
| Périmètre | R5 / ML5, N05 — E2E05/07, préparation du contrat sans dispatch ; N06/N07 distincts |
| Autorité | Morris décide ; ChatGPT revoit ; Pilote autorise l'exécution dans Studio |
| Mandat documentaire | GO Morris du 06/12 : créer le rapport de suivi N05 sur Git, consigner toutes les réserves, aucun correctif préalable. D1 factuel, branche dédiée `docs/next-n05-qualification`, un seul fichier, aucun commit direct main, PR ou merge. |
| Baseline intégrée | `main@48314eb3f66ce4df7d1b7736196da12d78991cce` — [PR #700](https://github.com/mcleland147/sfia-workspace/pull/700), [CI post-merge SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/47629847657) |
| RECETTE | Candidat technique `c37b3026`, build `SOI04SIZu7eLTtxuYaeT2`, port 3200, schéma 032, selon dernier [handoff livraison](https://github.com/mcleland147/sfia-workspace/blob/d7bb3c036e2bfc649da36f1ad42bad969115a7ea/sfia-review-handoff/latest-chatgpt-review.md). Arbres web identiques à main ; état local/DB courant NON OBSERVÉ directement. |
| Projet | Procura, même fil et dataset que N01–N04 ; aucun reset ni rejeu historique demandé |
| Référentiel | [Dossier de qualification intégrée](dossier-qualification-integree.md), [préparation](dossier-preparation-qualification-integree.md), [registre ML5](../couverture/ml5-registre-couverture-et-revue-de-developpement.md), [contrat d'acceptation](../contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md), [SEF](../../governance/SEF.md), [Roadmap](../../governance/roadmap.md) |

## 1. Objectif et arbitrage de poursuite

Qualifier la transformation d'un besoin métier capitalisé en contrat technique produit par Nora, inspectable et qualifiable par Studio, avant autorisation humaine et réalisation externe. Adapter l'oracle historique Intervenio (calculateur de priorité) au contexte Procura : composant autonome de contrôle de l'éligibilité des approbateurs de demandes d'achat. Ne pas construire toute l'application ni inventer de nouvelles règles métier.

Morris demande de consigner toutes les réserves, y compris les améliorations de l'instruction réellement transmise, sans lancer maintenant leur correction. Priorité : démontrer la chaîne de bout en bout — préparation, READY, autorisation, transmission Cursor, réalisation, retour et collecte des preuves — puis instruire les réserves sur les résultats effectivement observés. Pas de nouveau hardening préventif. Les écarts d'autorité, de cible ou de sécurité restent bloquants s'ils sont constatés.

N04 reçu avec réserves, intégré via #700, CI post-merge verte. Les réserves J03/J05, A02/R04, DEV-04, A03/A04/A06, dette TS et frontières D7/D9 REAL antérieures demeurent ouvertes ; ne pas assimiler N05 à leur clôture.

## 2. Séquence de qualification observée

Sources d'observation : captures fournies par Morris le 06/12 (rattachement Git vers 10:02–10:08 CET, archive initiale et archive du retest), échanges Pilote/Nora et revue ChatGPT. Les captures ne sont pas publiées dans ce commit ; aucun identifiant de tour, empreinte complète ou relevé DB n'est inventé.

| Repère | Action / observation | Verdict |
|---|---|---|
| N05-01 | Association explicite de `mcleland147/chantiers360` à Procura ; dépôt accessible, arborescence et branches affichées, vue lecture seule. | PASS visuel ; droits effectifs d'écriture du transport Cursor non démontrés. |
| N05-02 initial | Demande de préparer un composant autonome en tenant compte des arbitrages et de l'existant Git, sans lancer. Réponse pertinente, consultation README.md et package.json rapportée/affichée, activité sources LIMITED ; Nora annonce un contrat préparé, mais activité « Bridge contrat sans DRAFT — prepared null », production LIMITED, tour COMPLETE. Seul l'ancien contrat de cadrage N02 est visible. | Investigation PASS avec réserve ; matérialisation FAIL observé ; cause exacte non démontrée. |
| N05-02 retest | Le Pilote précise que le composant est une nouvelle intervention, indépendante de l'ancien contrat. Nouvelle intervention et contrat V1 DRAFT visibles, ancien contrat préservé. | PASS après clarification, réserve sur premier échec et restitution. |
| N05-03 | Inspection depuis Travail et Exécution : périmètre, inclusions/exclusions, mission, résultat, contrôle Pilote, critères, preuves, version et instruction intégrale consultables. | PASS visuel avec réserves ; IDs exacts, fingerprint et SHA de toutes les sources à confirmer. |
| N05-04 | Action « Vérifier si le contrat est prêt » disponible ; à ce checkpoint aucun résultat READY ni tentative observés. | NEXT / NOT RUN au checkpoint. |
| N06 | Autorisation exacte, dispatch, réalisation et publication éventuelle. | Hors réception N05 ; NON PROUVÉ à ce checkpoint. |
| N07 | Collecte et qualification des résultats, puis analyse Nora. | NOT RUN. |

La clarification réussie ne prouve pas que le premier refus était causé par `realizationOperation=first`. Le code permet plusieurs sorties `prepared:null` ; le motif `blockedReason` et la qualification/production persistées devront être consultés si diagnostic nécessaire. Ne pas rouvrir l'ancien contrat, ni le réutiliser pour cette mission.

## 3. Contenu métier et périmètre technique

Nora réutilise l'interdiction de l'auto-approbation, la validation DSI des achats informatiques et la suppléance préalablement désignée avec mêmes habilitations. Elle distingue l'obligation de validation DSI du fait que la DSI réaliserait toutes les étapes. Seuils 1 000 € / 5 000 € non arbitrés : hors règles acquises. Contradiction historique du Journal identifiée sans prétendre qu'elle a été résolue. Données insuffisantes : ne pas autoriser par défaut.

Dépôt `mcleland147/chantiers360` (public, application BatiNova existante). Nora propose `procura/approval-eligibility/`, branche dédiée issue de main, code autonome, tests automatisés, documentation locale. Aucune modification du code existant hors périmètre ; pas de PR, merge, déploiement, serveur/API réseau, DB ni automatisation du circuit complet. Pas de seuils financiers fictivement adoptés.

Lecture Git externe ChatGPT au 06/12 : main observé à `8c398c494dd918272aab5b2653777c6c21d2e76e`, dépôts et branches historiques existants. Cette lecture ne prouve pas la ref effectivement lue par Nora, les droits de l'installation Studio, ni les droits du workspace Cursor. Une branche proposée ne signifie pas branche créée. Seules données fictives/non sensibles dans ce dépôt public.

Contenu métier jugé suffisant par ChatGPT pour la poursuite nominale sous préconditions ; pas de certification de conformité technique, pas de réception globale N05 avant qualification READY observée, pas de GO REAL déduit de cette revue.

## 4. Réserves N05 — inventaire complet au 06/12

Toutes OPEN, à instruire après le parcours nominal selon impact et dépendances. Les identifiants sont des repères de suivi, pas des noms produit ou une nouvelle doctrine. Les attentes expressément formulées par Morris sont distinguées des propositions ChatGPT. Les solutions restent à concevoir et arbitrer.

| Réf. | Observation / attente | Traitement envisagé et preuve de sortie |
|---|---|---|
| N05-R01 — Titres courts | Morris : titres intervention et contrat beaucoup trop longs, synthèse métier de cinq à six mots maximum. | Convention éditoriale de production, titres concis et distincts, sans tronquer le sens ni introduire un classificateur linguistique Studio. Preuve sur plusieurs interventions/contrats naturels, titres lisibles en liste et détail. |
| N05-R02 — Identités éditoriales distinctes | Morris : intervention et contrat portent le même nom, ce qui rend leur distinction peu compréhensible. | Intervention = travail visé ; contrat = mandat technique précis ; version = état du mandat ; tentative = exécution. Examiner cardinalités/filiation et politique de titrage existantes, ne pas créer un objet parallèle. Exemple non normatif : « Éligibilité des approbateurs » / « Module de contrôle des habilitations ». Preuve de distinction au fil des contrats/versions. |
| N05-R03 — Répétitions | Morris : nom d'intervention répété partout dans la consultation, encombre l'espace et pollue l'affichage. | Hiérarchie de navigation et contexte unique au bon niveau ; conserver l'identité nécessaire sans redondance. Revue Figma/runtime des listes, panneaux et visionneuse. |
| N05-R04 — Espacements | Morris : sous-titres collés aux paragraphes dans Périmètre et effets et les autres onglets. « Exclusions » doit être clairement séparé de la phrase précédente, retour et espace avant l'intitulé. | Traitement transversal des six rubriques ; espacements inter-sections, distinction entre champs et texte, pas seulement une correction ponctuelle. Capture runtime avec vrais contenus longs. |
| N05-R05 — Listes et hiérarchie | Morris : impossible de savoir si les lignes qui suivent appartiennent toutes aux exclusions ou à une autre rubrique ; libellés bleus ambigus (notamment rubrique 3), listes sans puces. | Rendre les champs structurés en sous-sections explicites, listes avec puces, hiérarchie typographique cohérente. Conserver la séparation des données métier, pas de reconstruction par interprétation textuelle arbitraire. Mission/résultat, contrôle Pilote et limites/arrêt/réversibilité plutôt favorables, ne pas les refondre sans besoin. |
| N05-R06 — Vérifications/preuves/sources | Morris : surcharge de la rubrique 5, critères entre guillemets, Production Git et autres blocs trop bavards, utilité illisible. | Premier niveau orienté Pilote : critères, preuves attendues, sources et destination synthétique ; détails techniques accessibles à la demande. Vérifier lisibilité, absence de perte d'information et inspection intégrale toujours disponible avant autorisation. |
| N05-R07 — Redondance réelle des restitutions | Plusieurs éléments (tests, fichiers, Git, réserves) demandés dans rapport SDK, handoff et manifeste ; spécifications JSON et limites techniques exposées. | Distinguer affichage et instruction effective. Examiner le résultat N06/N07 avant simplification ; inventorier champs réellement consommés, corrélation, formats, limites et duplications. Réduire les répétitions inutiles sans perdre traçabilité, intégrité, contrôle D8/D9 ni retour original. Pas de suppression a priori d'une des trois restitutions. |
| N05-R08 — Sources sans titre | Morris : « Document de référence — titre indisponible » et identifiants D4 bruts peu utiles dans l'instruction technique ; références peu lisibles. | Résoudre titres métier fiables, type, révision, provenance et accès à la source ; distinguer sujet Journal, document et fichier Git. En cas d'indisponibilité réelle, expliquer sans inventer ni supprimer la provenance. Contrôler aussi les droits. Preuve sur source existante et inaccessible. |
| N05-R09 — Structure de l'élaboration Nora | Morris souhaite conserver la proposition ChatGPT : sections visibles dans l'instruction envoyée à Cursor, plutôt qu'un bloc dense. | Structure proportionnée : objectif ; Git Truth Check ; périmètre et fichiers autorisés/interdits ; contrat logiciel ; règles métier ; liberté d'implémentation ; tests ; STOP ; restitution. Vérifier instruction intégrale inspectée = instruction effectivement transmise ; pas de nouveau template concurrent de SFIA ni d'augmentation systématique du volume. |
| N05-R10 — Qualité du contrat logiciel | Bonne compréhension métier et isolation ; définition entrées/sorties/erreurs et distinction refus métier vs impossibilité de conclure perfectibles. | Examiner les choix réels de Cursor ; Nora fixe résultats, contraintes, règles, tests et limites, laisse à Cursor les choix d'implémentation autorisés. Préciser cas limites et insuffisance de données sans inventer d'arbitrage. Évaluer proportionnalité, ambiguïtés et résultats obtenus. |
| N05-R11 — Premier DRAFT non matérialisé | Tour COMPLETE et annonce favorable, mais bridge prepared null, ancien contrat seul visible. Retest après clarification favorable. | Diagnostic ciblé read-only (qualifications et activité, blockedReason, applicabilité, rattachement, production, clé et intervention) si utile ; distinguer refus correct de défaut de qualification/restitution. Preuve nouvelle mission vs révision/consultation, sans affaiblir les garde-fous ni rejouer l'historique. |
| N05-R12 — Activité incohérente | Activité affichée « En cours » malgré tour COMPLETE ; signal technique brut « Bridge contrat sans DRAFT — prepared null » et contradiction avec annonce Nora. | Restituer état réellement observé, distinction investigation suffisante / DRAFT créé / READY / dispatch, motif intelligible, statut terminal et limites. Pas de succès fictif ni masquage d'un refus. |
| N05-R13 — Sélection dynamique GitHub | Morris : un seul dépôt proposé, souhaite pouvoir choisir parmi les dépôts accessibles au compte et à l'installation GitHub App. Cause de la restriction actuelle indéterminée (configuration vs implémentation). | Analyser compte Pilote, installations et autorisations GitHub App, énumération effective/pagination, rattachement explicite d'un ou plusieurs dépôts et choix du dépôt/branche au contrat. Respecter droits et révocation, aucun élargissement silencieux. Preuve sur plusieurs dépôts autorisés et un dépôt non autorisé. Chantier d'intégration distinct si nécessaire ; pas de correction préalable N05. |

## 5. Analyse des obligations de restitution et de l'instruction

Vérification statique sur main@48314eb3 :
- [restitution-obligations.ts](https://github.com/mcleland147/sfia-workspace/blob/48314eb3f66ce4df7d1b7736196da12d78991cce/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts) : Studio ajoute les obligations communes `sdkReport`, `reviewHandoff`, `gitProductions` à côté des critères et preuves Nora ; destination et opérations Git conditionnelles. La volumétrie ne provient donc pas uniquement de Nora.
- [restitution-format.ts](https://github.com/mcleland147/sfia-workspace/blob/48314eb3f66ce4df7d1b7736196da12d78991cce/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts) : format v1 demandé, champs obligatoires/optionnels/nullables, manifeste, rubriques handoff, limites, conservation du retour SDK original. Le SDK ne garantit pas une sortie JSON native.
- [nora-contract-bridge.ts](https://github.com/mcleland147/sfia-workspace/blob/48314eb3f66ce4df7d1b7736196da12d78991cce/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts) et [service.ts](https://github.com/mcleland147/sfia-workspace/blob/48314eb3f66ce4df7d1b7736196da12d78991cce/projects/sfia-studio-next/web/src/domains/conversation/service.ts) : sorties sans DRAFT possibles, événement LIMITED avec motif et détails techniques.
- [nora-contract-prepare.ts](https://github.com/mcleland147/sfia-workspace/blob/48314eb3f66ce4df7d1b7736196da12d78991cce/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts) et [technical-contract-server-ready.ts](https://github.com/mcleland147/sfia-workspace/blob/48314eb3f66ce4df7d1b7736196da12d78991cce/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts) : DRAFT distinct du READY propriétaire, requalification positive des conditions.

Les trois restitutions ont des responsabilités distinctes : déclaration SDK originale, dossier de revue, productions/références immuables collectables. Les spécifications exhaustives ne sont pas toutes utiles à la lecture métier du Pilote. Examiner leur nécessité dans l'instruction réelle après exécution. Aucune suppression technique autorisée maintenant.

Proposition de regroupement futur (non arbitrée) : convergence de l'expérience contractuelle et qualité/proportionnalité des instructions (R01–R10, R12), diagnostic de matérialisation (R11) lié à ce lot si cohérent, intégration GitHub dynamique (R13) selon frontières et risques. Éviter treize micro-cycles.

## 6. Gate N05 → N06 et preuves à compléter

Morris prévoit de vérifier READY puis de lancer si aucune contre-indication. Avant l'acte d'autorisation :
- Vérifier le contrat de la NOUVELLE intervention, version/empreinte exacte, qualification serveur positive ; ne pas utiliser l'ancien contrat N02.
- Vérifier dépôt effectif, ref/base et SHA observés, workspace Cursor et droits effectifs ; branche dédiée non protégée, répertoire `procura/approval-eligibility/`, aucun autre dépôt ni modification BatiNova.
- Distinguer publication du code/livrables de PR/merge/déploiement. Lever toute ambiguïté si les exclusions « publication » contredisent la création de branche/commit/push nécessaire à la restitution. N'autoriser que les opérations expressément mandatées ; aucun push main, force-push, PR, merge, suppression ou secret. Ne pas considérer les opérations autorisables affichées comme déjà autorisées.
- Aucun mandat général implicite ; vérifier que le consentement exact du Pilote couvre les effets choisis. Un Oui/Exécuter peut déclencher le dispatch dans la même requête.
- Si précondition non établie ou contradiction bloquante : ne pas déclencher avant clarification. Les réserves UX seules ne bloquent pas la recette nominale.

Après déclenchement légitime, collecter sous N06/N07 : identité tentative/run et empreinte de l'instruction transmise, événements réellement observés, résultat Cursor original, tests réels et limites, état Git/ref/SHA, handoff/manifeste et productions accessibles, absence de modification hors répertoire autorisé, qualification D8 et analyse Nora distinctes. Ne pas confondre résultat déclaré et observé. Ne pas provoquer d'incident ni de rejeu pour compléter artificiellement la preuve.

## 7. Checkpoint de sortie

N05 IN PROGRESS ; N05-01 PASS visuel ; N05-02 PASS après clarification avec réserve initiale ; N05-03 PASS visuel avec réserves ; N05-04 résultat non observé au moment de ce document. N06/N07/N08 non qualifiés. Aucune exécution, écriture métier ou mutation runtime réalisée par ChatGPT au titre de cette capitalisation.

R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Ce rapport individuel sera complété lors de la réception N05 puis référencé dans le dossier global au prochain lot de consolidation. Ne pas réécrire les preuves N01–N04. Le checkpoint post-merge de #700 est rappelé ici sans modifier la Roadmap historique dans ce mandat.
