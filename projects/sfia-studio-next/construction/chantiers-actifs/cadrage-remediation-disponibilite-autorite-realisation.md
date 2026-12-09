# SFIA Studio Next — Cadrage du macro-lot de disponibilité et d'autorité de réalisation

**Date / version :** 07/12/2026 — Europe/Paris — v0.2, consolidation après arbitrages Morris.
**Autorité produit :** Morris.
**Nature :** référentiel de remédiation N05, orientations et contrats d'acceptation validés en conversation ; modalités d'implémentation à qualifier.
**Statut :** DOCUMENTED / FUNCTIONAL ORIENTATIONS VALIDATED BY MORRIS / NOT IMPLEMENTED / NOT ADOPTED. Mandat documentaire direct donné par Morris le 07/12 ; le contrat Cursor distinct borne la réalisation. Ni VALIDATED SPEC exhaustive, ni réception technique, ni GO N06, PR, merge ou promotion.
**Destination :** branche documentaire candidate `docs/next-n05-qualification-consolidated`, même famille que le cadrage du lot 1. Le [cadrage initial](https://github.com/mcleland147/sfia-workspace/blob/99d0028eae6c8fa3ae860927cfb6f79a2beb238d/projects/sfia-studio-next/construction/chantiers-actifs/cadrage-remediation-disponibilite-autorite-realisation.md) reste accessible à sa ref immuable. Les orientations courantes ci-dessous prévalent sur ses hypothèses de périmètre.

## 1. Contexte, trajectoire et résultat utilisateur

N05 ACCEPTED BY MORRIS WITH RESERVES (06/12). Deux macro-lots de remédiation dans R5 / ML5 produit, et non deux releases. Le [lot 1 — Fiabilité et expérience du contrat](cadrage-remediation-fiabilite-experience-contrat.md) a été reçu par Morris en conversation le 07/12 avec réserves résiduelles ; candidat DEV 4902f21a. Cette réception reste à consolider dans le suivi opérationnel et la Roadmap, sans inventer une clôture Git. Le [suivi lot 1](suivi-remediation-fiabilite-experience-contrat.md) et le [suivi global](suivi-realisation-gouvernee-et-resultats-ml5.md) sont des traces de pilotage distinctes. Les états anciens de ces documents ne sont pas des décisions plus récentes que le présent arbitrage.

**Résultat du lot 2 :** le Pilote accède aux intégrations et aux dépôts effectivement autorisés, prépare avec Nora un contrat applicable, autorise la version exacte, et suit la tentative sans ambiguïté. Réparer les réserves N05 et établir les protections indispensables à N06 ; ne pas corriger par anticipation les fonctionnalités aval non encore exercées. Un macro-lot cohérent, un intégrateur Cursor, un contrat d'acceptation commun. Un cycle intégré proposé et accepté dans la trajectoire ; parallélisme interne seulement sur interfaces et fichiers maîtrisés.

**Trajectoire :** lot 1 reçu avec réserves → lot 2 A–D → revue et réception DEV Morris → chantier transverse dédié Nora/Studio (KNOWN GAP — DEFERRED BY MORRIS / NO BUILD GO) → gates de livraison/qualification intégrée → N06 puis N07/N08. Axe E reporté à la qualification réelle N06/N07. N06 NOT AUTHORIZED / NOT RUN ; N07–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

### 1.1 Git et environnement de référence vérifiés le 07/12

| Ref distante | SHA |
| --- | --- |
| main | 48314eb3f66ce4df7d1b7736196da12d78991cce |
| fix/next-contract-reliability-experience (candidat technique lot 1) | 4902f21a7abcff0e896206729a29cc6f724e9ee9 |
| docs/next-n05-qualification-consolidated (base de cette publication) | 99d0028eae6c8fa3ae860927cfb6f79a2beb238d |
| fix/next-recette-operational-authority (RECETTE protégée) | d73083369d622f2b01e1cd879d8fe8a784e7c33f |
| sfia/review-handoff (rapport lot 1) | d781c3ff7cdd3310b6bde7749882d49ba9e23607 |

DEV :3100, build 1ctxm3g5iYvFYrZFTa9Vf au SHA 4902f21a, schéma 032, selon dernier handoff ; RECETTE :3200, build 9wEaE4oJwCrvn1ofMhYSS au SHA d7308336, schéma 032, selon rapports. Git local, DB, secrets, processus, worktrees, configuration effective : NON OBSERVÉS directement par ChatGPT. Main reste au checkpoint N04 ; branche documentaire N05 non mergée. Aucune promotion ni mutation environnement par cette publication. [Handoff lot 1](https://github.com/mcleland147/sfia-workspace/blob/d781c3ff7cdd3310b6bde7749882d49ba9e23607/sfia-review-handoff/latest-chatgpt-review.md).

### 1.2 Sources et hiérarchie

- [SEF v0.2](../../governance/SEF.md), [Roadmap](../../governance/roadmap.md), [ENV-01](../../governance/environnements-recette-et-promotions.md), [versioning](../../governance/product-versioning.md), [nommage](../../governance/product-naming-conventions.md) : ref documentaire 99d0028e. ENV-01 et versioning validés ; addenda candidats distingués de main.
- [Registre N05 R01–R35](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md), propriétaire des statuts de réserve.
- [ML4/ML5 Git/Cursor](../../governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md), [conduite cognitive native](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [exclusivité cognitive Nora](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md), [usage réel et frontière d'autorité](../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md).
- [Git gouverné](../../conception-fonctionnelle/integration-git-gouvernee.md), [préparation et réalisation gouvernée](../../conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md), [production contractuelle native](../../architecture-technique/nora/contrat-technique-production-contractuelle-native.md), code Next à 4902f21a. [Vision fondatrice](../../cadrage/vision-cible/README.md) : index consulté, images non relues ; pas de nouvelle conception visuelle.
- SFIA v2.6 externe : `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` et `prompts/templates/sfia-cycle-execution-template.md`, sur main 48314eb3, blobs 3315bbae4757ad42255d16cba47d9e32be2a7842 et f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1. Le présent registre ne constitue pas un template parallèle.
- Git/preuves > décisions > documents > mémoire > hypothèses. Les propositions techniques restent à confirmer par inspection, sans nouveau choix de persistance ou architecture implicite.

## 2. Invariants et responsabilités

Pilote : choix, arbitrages métier, cohérence documentaire, autorité des effets. Nora : seule autorité cognitive, lecture des sources autorisées, préparation/recommandation, interprétation ; aucune décision humaine inventée. Studio : matérialisation, intégrité, droits, version, restrictions opposables, contrôle des effets, observation et traçabilité. Cursor : exécution technique et choix d'implémentation dans le mandat ; credentials et outils administrés hors Studio. Morris décide les gates de construction ; ChatGPT prépare/revoit ; Cursor intégrateur exécute. Distinction stricte entre Git métier et Git de construction.

Conserver D7 natif, admission durable, fencing, non-duplication, versionnement, lecture paginée exacte, corps intégral et empreintes. READY et C5 de campagne superseded ; aucun préflight MCP bloquant ni qualification cognitive supplémentaire. Historique intact. Git optionnel pour un projet. Pas de nouvelle couche de gouvernance ni de moteur de dépendances. Les opérations sensibles restent soumises à l'autorité exacte.

## 3. Axe A — Intégration Git dynamique (VALIDATED BY MORRIS)

### 3.1 Arbitrages fonctionnels

| ID | Orientation validée |
| --- | --- |
| A01 | Inventaire dynamique des dépôts accessibles à l'identité authentifiée et à ses installations ; tous ou sélection selon choix GitHub, pagination et rafraîchissement. |
| A02 | Parcours natif depuis Paramètres > Intégrations : installation/autorisation officielle GitHub App puis retour dans Studio ; pas de création d'app, de saisie d'ID ou de clé par le Pilote. |
| A03 | Le Pilote peut modifier sa sélection ultérieurement via GitHub ; Studio actualise et permet rattachement/détachement à ses projets ; pas de dépôt imposé. |
| A04 | Socle de permissions commun par App de lane ; capacités potentielles élargies, sans confondre permission fournisseur et mandat produit. |
| A05 | Actions Studio sous identité GitHub du Pilote (user-to-server), intersection des droits utilisateur/App/installation et droits projet ; pas de fallback plus privilégié. |
| A06 | Nora lit les sources effectivement accessibles de manière autonome et prépare les effets autorisés ; écritures documentaires natives gouvernées, merge distinct ; pas d'extension automatique des opérations livrées. |
| A07 | Cursor utilise ses propres credentials et autorisations, jamais un jeton Studio transmis tacitement. |

Identité D1 (connexion Studio), autorisation Git D9, installation, sélection fournisseur, rattachement projet et mandat D6/D7 sont distincts. Aucune fuite inter-Pilotes/inter-projets ; un dépôt commun ne partage pas les données privées Studio. Un compte sans dépôt autorisé voit un inventaire vide, non un dépôt de substitution. Une organisation n'est accessible que par consentement et droits effectifs. Les refus, expiration, suspension, retrait, détachement ou révocation affectent les nouveaux accès ; préserver les traces historiques sans exposer du contenu interdit.

### 3.2 Configuration GitHub App et frontière du lot

DEV App sfia-studio-next-dev : callback http://127.0.0.1:3100/api/integrations/github/callback, App privée constatée, webhook inactif ; sélection de dépôts de test conservée par recommandation, état effectif après modification non vérifié. Morris rapporte avoir enregistré les permissions suivantes : Metadata R, Contents RW, Pull requests RW, Actions RW, Checks R, Commit statuses R, Workflows écriture (selon valeurs proposées GitHub), Issues RW, Deployments R, Administration R ; autres accès inchangés. Acceptation effective des permissions sur l'installation à vérifier, pas de claim d'accès acquis. RECETTE App distincte :3200, inchangée. Configuration rapportée, pas de secret dans Git.

Activation de l'autorisation OAuth pendant l'installation et ouverture publique de l'App DEV après qualification de la protection multi-Pilote, sous action Morris explicite ; ne pas ouvrir prématurément l'App ni sélectionner tous les dépôts personnels. Retour OAuth sécurisé (state, origine, callback, identité/installation vérifiées), parcours d'installation et mise à jour à tester. Pas de Setup URL imposée si le parcours OAuth applicable suffit ; vérifier le comportement réel. Ne pas modifier automatiquement les réglages globaux GitHub, les secrets ou les apps RECETTE. Incident de session/Invalid origin : hors correctif général demandé ; si réellement bloquant pour A, qualifier le lien et STOP pour arbitrage plutôt que contourner l'authentification.

Les permissions ne créent pas les fonctionnalités. Pas de nouveau service CI/CD, issues, administration, création/suppression de dépôt, bypass, force push, modification de protections ou merge implicite. GitHub App commune à plusieurs utilisateurs par lane, installations distinctes selon le consentement ; pas de copie des credentials personnels Morris pour d'autres Pilotes.

### 3.3 Contrat technique et preuves

Code 4902f21a, sous web/src/domains/integrations : github-app-config.ts (b51599c0), github-app-user-oauth.ts (586a9ab6), real-github-provider.ts (e726e263), resource-service.ts (9dc101d8). App/lane et installation/owner/repo fixes, allowlists campagne, pagination per_page=100 sans parcours complet, assertion sandbox, lecture installation prioritaire ; certains accès ignorent pilotId. Cause exacte du seul dépôt visible en usage non démontrée. Examiner routes OAuth, stockage et renouvellement des jetons, modèles integrationAuthorizations/authorizedRepositories/projectGitLinks, clés d'identité installation et caches, permissions effectives et consommateurs. Réutiliser les objets existants ; aucune migration ou nouveau modèle sans GO. Remplacer les contraintes de campagne par des contrôles d'identité et droits effectifs, jamais simplement les supprimer. Une lecture refusée sous identité du Pilote ne bascule pas sur un jeton installation plus privilégié. Vérifier les droits selon les opérations ; ne pas inférer l'accès à une opération spécifique de la seule visibilité d'un repo ou d'un booléen push. Lane et identité App restent isolées.

Acceptation : deux Pilotes aux ressources distinctes et communes, plusieurs dépôts/installations, inventaire vide, pagination complète, refresh/retrait, autorisation expirée, repo non autorisé, accès croisé refusé, pas de fuite par cache ou références D8, cible écriture contrôlée, aucun token dans UI/log/handoff. Tests substitués sur chemin propriétaire et tests authentifiés read-only seulement sous mandat et identités disponibles. Si schéma/architecture ne permettent pas cette isolation, STOP avant contournement.

## 4. Axe B — Disponibilité opérationnelle (VALIDATED BY MORRIS)

| ID | Orientation validée |
| --- | --- |
| B01 | Usage nominal Nora LIVE, Git REAL, Cursor LIVE lorsque configurés ; aucune bascule silencieuse en simulation. |
| B02 | Dégradation indépendante ; capacité indisponible explicitement, sans blocage systématique des autres capacités. |
| B03 | Configuration durable propre à chaque lane, racine workspace provisionnée, pas d'armement par scénario. |
| B04 | Administration credentials, comptes, MCP et outils Cursor hors Studio ; Studio transmet, supervise et restitue. |

Mode test explicitement sélectionné et provenance conservée. DEV nominal comme RECETTE et futur STABLE ; pas d'effet réel par l'intégrateur. Les projets et les capacités indépendantes restent utilisables. Contrôles de sécurité/budget légitimes conservés. Configurations manquantes/invalides : diagnostic clair ou refus de démarrage selon criticité, sans lecture des secrets d'une autre lane.

Code : cursor-sdk-adapter.ts (0f1d1480) retourne SCRIPTED hors LIVE ; github-provider.ts (e4c57f43) retourne SCRIPTED hors REAL ; nora-adapter.ts (ec0c3c61) comporte des chemins D8 simulés conditionnés à SFIA_REALIZATION_ANALYSIS_LIVE. Qualifier les résolveurs et scripts de démarrage existants, pas de refonte D8 : assurer mode nominal explicite et absence de substitution silencieuse, sans anticiper le traitement des résultats. Pas de nouveau dashboard ni preflight MCP. Respecter ENV-01 : ports 3100/3200, worktrees/builds, DB/rôles, volumes, sessions et secrets séparés ; racine durable dédiée hors temp fragile, vérification des chemins. Collision cookies localhost = réserve existante, mitigation profils séparés, exit avant STABLE ; ne pas déclarer isolation session prouvée. Préserver RECETTE sans modification. Les credentials locaux d'un exécuteur ne sont pas réputés multi-Pilote ; limite d'exploitation à qualifier, pas d'usurpation d'identité.

Acceptation : modes réels explicitement configurés, valeur manquante/incorrecte et service indisponible sans réussite fictive, tests SCRIPTED isolés, fonctionnalités indépendantes, redémarrage et provisionnement durable vérifiés sur DEV autorisé ; aucun changement RECETTE.

## 5. Axe C — Mandat exact et autorité (VALIDATED BY MORRIS)

| ID | Orientation validée |
| --- | --- |
| C01 | Deux situations seulement : mission sans dépendance Git, mission nécessitant Git. Lecture, écriture, publication sont des opérations du mandat, pas des catégories fonctionnelles supplémentaires. |
| C02 | Nora définit objectifs, résultats, contraintes, périmètre, exclusions, critères et STOP ; Cursor choisit sa démarche dans ces limites. Pas de prescription artificielle de tous les fichiers/commandes. |
| C03 | Confirmation Oui/Non de la version exacte ; aucune autorisation implicite, pas de READY. Une modification matérielle nécessite autorité applicable à la nouvelle version. |
| C04 | Contrôles factuels Studio : identité/propriété, contrat courant/empreinte, décision, intervention, droits, restrictions, concurrence, STOP, transmission. Un seul moteur D6. |
| C05 | Responsabilité documentaire première du Pilote, Nora conseille ; Studio ne fait respecter que les restrictions explicites et techniquement opposables. Pas de moteur de fraîcheur/propagation documentaire. |
| C06 | Contrat intégral inspecté et autorisé = contenu transmis ; métadonnées de lancement distinctes ; preuve à la frontière SDK puis preuve LIVE sous N06. |

C01 : aucun Git imposé pour une mission qui n'en a pas besoin, y compris au titre d'une restitution artificielle. Si la mission prévoit une action Git, même lecture seule ou publication de preuves, elle nécessite Git ; cette qualification n'autorise pas automatiquement toute opération Git. Le mandat décrit ressources et opérations pertinentes. Une publication de handoff/preuve est une mutation, distincte d'une modification du code métier. Les trois types de restitution existants restent identifiables, applicables selon mission et autorité ; absence/N/A honnête, pas de suppression anticipée ni refonte des collecteurs D8. Si adaptation du format canonique indispensable, préserver versionnement et lecture historiques ; STOP si décision structurante nécessaire. Ne pas recalculer les empreintes des anciens contrats.

C05 : distinguer source consultée, référence requise par l'instruction et restriction explicitement opposable. Publication V4 n'invalide pas automatiquement une mission autorisée sur V3. Si restriction exige dernière version applicable, vérifier cette condition lorsqu'elle est formellement représentée ; la cohérence générale demeure un arbitrage du Pilote. Ne pas réactiver le contrôle global des sources consultées. R24 : identifier la représentation propriétaire existante, établir les protections applicables avant N06 ; si insuffisante, réserve bloquante et arbitrage, pas de nouveau moteur par anticipation.

Code : restitution-obligations.ts (5b1031c5) ajoute create_branch/commit/push dès destination résolue, bloque sans repo ou commit/push et contrôle les refs ; cursor-attempt-service.ts (466a4c3e) consomme publicationOps pour needsWrite et vérifie préparation/confirmation/dispatch/post-claim ; mandate-applicability.ts (9e3b452e) ancien contrôle D4 non nominal ; cursor-authority.ts (391a68f8) D6 ; technical-contract-fingerprint.ts (19e6413e), projectIntegralContract/projectCursorTransmission, SDK. Vérifier tous les consommateurs, distinction dépôt/ref/base/branche/chemins/ops suffisamment bornés et choix technique laissé à Cursor dans les limites. Aucun ajout automatique de permissions. Base Git vérifiée selon la condition réellement mandatée, pas seulement présence parmi les têtes de refs. L'identité Git Cursor reste distincte ; le prompt et cwd ne démontrent pas un confinement système. Ne pas déclarer contrôles applicatifs = sandbox SDK.

Acceptation : sans Git, lecture seule et écriture explicitement autorisée (cas de tests internes, pas 3 catégories UX), publication de preuves seule, refus cible inconnue/non autorisée ou divergente, droits révoqués, restrictions explicites pertinentes et source seulement consultée non bloquante, contrat historique/empreinte modifiée refusés, exactitude du payload UTF-8 et corrélation décision/contrat/version/tentative à la frontière substituée. Aucun dispatch pour clarifier le mandat. R07/R10 et réception réelle à qualifier en N06/N07.

## 6. Axe D — Exécution, supervision et reprise (VALIDATED BY MORRIS, borné N05)

| ID | Orientation validée |
| --- | --- |
| D01 | Parcours simple : disponible, confirmation, refus ou autorisation, transmission, prise en charge, terminaison observée ; états propriétaires existants réutilisés. |
| D02 | Suivi factuel selon les observations réellement disponibles, sans pourcentage/activité inventés. UI existante fiabilisée, pas de refonte. |
| D03 | Le Pilote pilote ; Cursor agit dans son mandat, Nora conseille, Studio observe. Pas d'orchestration autonome d'arbitrages humains. |
| D04 | Refus avant lancement distinct de STOP demandé et arrêt confirmé. STOP ne vaut pas rollback ; préserver les effets déjà produits. |
| D05 | Un bouton Actualiser, qui relit/interroge/réconcilie la même tentative selon son état ; jamais de nouveau dispatch. Reprendre/Relancer à la demande du Pilote, sous autorité applicable et absence de double effet. |
| D06 | Fin technique distincte de réception : Nora recommande, Pilote arbitre dans le chat, état durable de résultat. Pas de boutons accepter/refuser/valider ni inscription systématique des réceptions au Journal des décisions ; traçabilité interne conservée. **Orientation cible validée, réalisation/qualification différées.** |

D05 : distinction interne observation/réconciliation non exposée en actions concurrentes. Si ACK perdu ou état inconnu, actualiser la même tentative, ne pas annoncer un échec ni lancer à nouveau ; pas de relance automatique. Une reprise avant effet exige absence d'envoi établie et autorité courante ; après arrêt/échec nouvelle réalisation selon mandat et décision, pas de doublon. STOP demandé non confirmé doit rester explicite. Pas de simulation de réussite.

Code : cursor-attempt-service.ts (466a4c3e) refuseCursorExecution persiste CANCELLED + CURSOR_EXECUTION_REFUSAL, réconciliation CAS/claim et idempotencyKey ; components/figma/realization-followup.ts (f4a79af6) peut projeter « Tentative préparée » après refus, action reconcile distincte ; adapter SDK (0f1d1480) distingue STOP demandé et observation. Examiner les consommateurs réels, ne pas déduire qu'un CANCELLED est toujours un refus : décision et faits de tentative font foi. Corriger l'état affiché et les retours concurrents selon état réellement persisté, sans nouvelle machine à états.

Acceptation : refus sans Oui/dispatch, nouvelle préparation possible sans effacer l'ancien refus, actualisation idempotente et non-mutative côté fournisseur, ACK perdu/état inconnu, concurrence double clic/claim/réconciliation, STOP non confirmé vs confirmé, accès rapport révoqué sans fuite. R34 : lecture seule autorisée dans un mandat distinct ou explicitement borné à la RECETTE existante, tentative Procura efx_6f9363e5, V1, décision, absence d'appel/dispatch et nouvelle préparation ; aucune modification de données, pas de confirmation popup. Si inaccessible, NON OBSERVÉ et réserve. D06 : ne pas construire le workflow de réception maintenant ; vérifier seulement absence de confusion entre fin/acceptation dans le périmètre exercé.

## 7. Axe E — Restitutions opérationnelles et preuves (DEFERRED BY MORRIS)

Hors périmètre de construction du lot 2. Conserver rapport SDK original, Review Handoff produit et productions/manifeste Git lorsque applicables. Qualification de la réception effective, collecte, intégrité des pièces, analyse Nora, réception conversationnelle et rationalisation des restitutions lors de N06/N07 ou après observation pertinente. Ne pas confondre ce Review Handoff produit avec le handoff SFIA v2.6 de construction.

R07/R10 OPEN — preuve réelle différée. Six échecs historiques rapportés au lot 1 : cinq ml5-c4-triple-restitution (D8, collecte concurrente, détachement, révocation, pièce inaccessible) et C6 publication-nora-cloture (focus/révision et condition UNQUALIFIED). Ne pas les déclarer tous préexistants, résolus ou hors risque. Seulement les protections d'accès, révocation, concurrence ou autorité indispensables avant effet réel sont IN au titre A/C/D ; autres anomalies restent ouvertes avec exit N06/N07 et revue Morris. Pas de changement d'assertion pour obtenir PASS. Si protection bloquante non démontrée, STOP N06, même si E différé.

## 8. Cartographie des réserves et conditions de sortie

| Réserves | Traitement |
| --- | --- |
| R13, R25 | A/B/C : inventaire dynamique, droits effectifs, disponibilité |
| R14, R16 | SUPERSEDED ; non-régression du remplacement, pas de READY/C5 |
| R17, R30, R34 | D : refus, état, preuve read-only Procura ; conversation transverse distincte |
| R24 | C : restriction explicite, préalable N06, pas de moteur automatique |
| R26–R27 | B : modes et provisioning |
| R31 | A/D : concurrence, révocation, non-fuite |
| R32 | C/D : exactitude mandat, Git, transmission |
| R07–R10 | Acquis du lot 1 préservés ; cohérence des obligations IN ; qualité et restitution réelles différées |
| R28, R35 | Documentation as-built, sécurité et limites selon impact ; pas de clôture globale |
| R12, reliquats R17/R22/R23 | Chantier conversationnel transverse distinct, NO BUILD GO |
| C6 et cinq échecs historiques | Analyse ciblée des protections nécessaires ; sinon report explicite, pas de claim de résolution |

Cette cartographie complète le registre N05 sans modifier ses statuts à elle seule. N01–N04 restent dans leur propre registre ; acquis du lot 1 préservés.

## 9. Organisation intégrée, impacts et qualification

Cycle Delivery / INC, profil Critical proposé pour risque d'isolation multi-Pilote, identité Git et autorité au point d'effet. Pas de Critical par confort. Un intégrateur, diagnostic initial ciblé, A/B et C éventuellement en sous-travaux non concurrents sur les mêmes fichiers, D et intégration commune ; tests, docs et preuves dans le lot. Pas de micro-cycles artificiels.

| Zone | Impact / limite |
| --- | --- |
| Git/OAuth/API/D9 | Élevé : identités, tokens, pagination, droits et routes ; préserver contrat des consommateurs |
| Configuration/runtime | Modes, scripts, racines, isolation ENV-01 ; aucun croisement de lanes |
| D6/D7/contrat/SDK | Élevé : exactitude, compatibilité, mandat et point d'effet ; pas de nouveau moteur |
| UI de suivi | Ajustement ciblé de l'existant, contrat visuel et captures avant/après ; pas de refonte Figma |
| PostgreSQL | Réutilisation des modèles, pas de migration, reset, backfill, nouvelle persistance sans GO |
| D8/D9 résultats | Interfaces de sécurité seulement ; E et D06 aval OUT |

Preuves : inventaire et isolation multi-Pilotes, révocation/cache, modes et dégradation indépendante, mandat avec/sans Git et permissions effectives, restriction opposable, empreintes et payload, refus et actualisation sans nouveau send, concurrence et STOP, non-régression lot 1. Tests unitaires + intégration PostgreSQL isolée + transports substitués au point d'effet propriétaire + navigateur authentifié si possible, captures ciblées. Distinguer DOCUMENTED / IMPLEMENTED / COVERAGE VERIFIED / BEHAVIOR PROVEN et LIVE/REAL ; jamais DETERMINISTIC PROVEN = READY FOR REAL. Aucune preuve LIVE Cursor métier par l'intégrateur ; preuve réelle N06/N07 sous gate distinct. Tests de sécurité bloquants non PASS => pas de readiness. Anciennes preuves, historiques et bases préservés.

## 10. Mandat de construction et gates (contrat Cursor distinct)

Morris demande après publication de ce registre un prompt Cursor SFIA v2.6 en texte brut et la publication du candidat source correspondant au runtime DEV, en plus du handoff. Branche technique proposée dans le cadrage validé : fix/next-contract-reliability-experience à 4902f21a ; toute divergence réelle STOP. Publication du seul lot sur cette branche (commit/FF push, jamais main) et livraison DEV exactes, suivant le mandat instancié. Aucun artefact .next/node_modules, dumps, secrets ni données de runtime commis : publication du **code source exact testé/construit/servi**, manifeste non secret, SHA/arbre web et web/src, build, port, PID, schéma, smoke, rollback, vérification distante ; pas de publication de binaires par défaut. RECETTE d7308336 et STABLE protégées. NO RELEASE, source unique version existante, delivery-history append-only, pas de version officielle attribuée.

Handoff SFIA v2.6 Full, required / publish-in-cycle, .tmp-sfia-review/chatgpt-review.md réinitialisé, mono-cycle, créations intégrales et modifications par diff/sections, preuves et limites, date/heure. Publication séparée sur sfia/review-handoff, seul sfia-review-handoff/latest-chatgpt-review.md, commit mono-fichier FF, relecture SHA/fichier distant, retour branche technique. L3 handoff n'est pas le mandat du push projet. Pas de PR, merge, force push, suppression, modification des chemins méthode protégés, adoption, effet métier réel, migration ou RECETTE. STOP si choix architecture/persistance nouveau, permissions non maîtrisées, protection non démontrée ou base divergente ; remonter à Morris.

Créer dans le cycle technique le suivi vivant `suivi-remediation-disponibilite-autorite-realisation.md` sur la branche technique, avec registre des travaux, preuves, réserves, décisions, checkpoints et exit ; ne pas créer un second registre normatif. Synchroniser les sources Next impactées et l'historique de delivery dans le même lot ; les modifications normatives non couvertes nécessitent un GO D2. Relire le cadrage à sa ref publiée et ne pas fusionner toute la branche documentaire par inertie. Le présent registre trace les orientations, pas les preuves futures.

**Gate de sortie :** revue intégrée du candidat exact, protections démontrées ou réserve bloquante explicitée, restitution complète des travaux, réception Morris. Puis cadrage du chantier transverse conversationnel ; N06 distinctement autorisé après protections applicables établies. Aucun verdict ADOPTED, release ou gate L5 global.
