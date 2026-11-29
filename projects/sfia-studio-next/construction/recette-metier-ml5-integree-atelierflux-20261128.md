# SFIA Studio Next — Campagne de recette métier intégrée ML5
## AtelierFlux — du besoin à la préparation d'une réalisation, sans exécution

| Champ | Valeur |
| --- | --- |
| Date / version | 29 novembre 2026 — v0.5 ; scénario initial v0.1 conservé, PV §10, diagnostic §11, reprise §12, PV final et décision de fin de campagne §13 |
| Nature | Cahier opérationnel D1, non normatif ; **CAMPAGNE ATELIERFLUX TERMINÉE SUR DÉCISION MORRIS, AVEC RÉSERVES** ; PV final §13 prioritaire sur les instantanés historiques |
| Mandat Morris | Préparer une nouvelle campagne fictive couvrant les travaux ML5 et les corrections transverses, hors exécution et résultat de réalisation ; GO création/publication du dossier Git donné en conversation |
| Pilote / accompagnement | Morris joue le métier et décide ; ChatGPT accompagne un échange à la fois, constate et tient le PV sous mandat ; Cursor uniquement pour diagnostic/proof gap sous GO séparé |
| Candidat produit | `61976b98be2dfdfb92e9639e2fb10c51caa3276f`, tree `d4fb3d198087fe45bc1c8775218f0491e67ba3f6`, publié ; candidat initial 785253fd conservé dans l'historique |
| Runtime de référence | RECETTE :3200, BUILD `jPuqiNPLoh9eKUdBF_ttz`, PG :5434 sfia_next_recette_ml4, schéma 029 ; rapporté, NON OBSERVÉ localement par ChatGPT ; dernier cutover 09287ee2 |
| Base main | `997897fd7cf914771e7d08e8030dc7123fab7d25` |
| Git documentaire | `docs/next-openai-studio-convergence-20261126` ; base `3bbae31f949599a765466891a74f14a1e3fc60bd` ; non mergée |
| État programme | R5 IN PROGRESS / ML5 OPEN / L7 CONSTRUCTION ET QUALIFICATION TECHNIQUE ACCEPTED WITH RESERVES / AtelierFlux UAT SESSION CLOSED WITH RESERVES / LIVRAISON 1 NOT ACCEPTED au sens du gate global (aucune décision distincte) / 17 MP non clos globalement / Gate C OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |
| Données | AtelierFlux créé en RECETTE ; préserver projet, fil, Journal, documents, versions et traces d'échec. T08 quater abouti ; publication Git partielle exercée en extension du scénario. Equipéo et MaintiPlan hors campagne. |
| Autorisation LIVE | Tours effectivement joués par Morris, y compris T08 quater ; GO LIVE/enveloppe chiffrée distincts non tracés. Poursuite un envoi à la fois sous validation Morris des limites applicables. Aucun dispatch ni WEB/Admin/audio LIVE. |

## 1. Finalité et frontières

Évaluer le service rendu par Nora et la cohérence du produit depuis le portefeuille jusqu'à un projet prêt à être confié à une réalisation : compréhension, profondeur adaptée, investigation, continuité cognitive, capitalisation sélective, pilotage gouverné, documents exacts, consultation et reprise, allocation, consommation et UX. Le Pilote doit pouvoir travailler normalement, sans connaître les noms de capacités ou les structures internes. Le fil rouge n'est pas une simulation de Cursor.

IN : convergence OpenAI–Studio, travaux E1–E5, L1–L5 et les six mandats de L7, non-régression des fondations ML1–ML4 mobilisées dans le parcours. La préparation et l'inspection d'une proposition de mission sont un dernier contrôle amont facultatif (CA-01/04), sans accord d'exécution. Les réponses et productions intellectuelles de Nora sont bien IN : le « résultat » exclu est le résultat de réalisation technique et sa restitution post-exécution.

OUT : dispatch, exécution, arrêt/reprise Cursor SDK en REAL, écriture/publication/merge Git, dossier de résultat, rapport, bilan et qualification D8 post-exécution, Capacité 2, benchmark long T08, activation WEB LIVE/Admin, dictée LIVE L6 différée, nouvelle fonctionnalité, Figma write, configuration, migration, correction code. Les entrées ou représentations d'exécution non alimentées doivent être honnêtes ; leur comportement peuplé reste NOT RUN. R-M3-PROOF-FOCUS, R-REC-BOOT-01 dans sa dimension de restitution, CA-05–08 et parties correspondantes D/E/F/G/H du registre ne sont pas clos. Ne pas créer de données de réalisation pour remplir un écran.

Le produit peut présenter des capacités incomplètes ; les constater (PARTIAL, FAIL, BLOCKED ou DEFERRED) plutôt que contourner, forcer, ou prétendre qu'elles fonctionnent. Aucun nouveau registre normatif ni nouvelle liste de MP : cette campagne instancie les sources existantes sur un nouveau projet.

## 2. Sources de référence et capitalisation

Refs figées : produit [785253fd](https://github.com/mcleland147/sfia-workspace/tree/785253fd7003b95af631248da6bdff6279b2e541/projects/sfia-studio-next), main [997897fd](https://github.com/mcleland147/sfia-workspace/tree/997897fd7cf914771e7d08e8030dc7123fab7d25/projects/sfia-studio-next), suivi [v0.37 §42](https://github.com/mcleland147/sfia-workspace/blob/3bbae31f949599a765466891a74f14a1e3fc60bd/projects/sfia-studio-next/construction/suivi-trajectoire-corrective-post-recette-equipeo.md), [handoff cutover](https://github.com/mcleland147/sfia-workspace/blob/9abac5c3823109e3859af01d5302f2b6331b9437/sfia-review-handoff/latest-chatgpt-review.md), [handoff qualification](https://github.com/mcleland147/sfia-workspace/blob/141f71fcaaaa52af7bef1bbec16fdeee593c3b8d/sfia-review-handoff/latest-chatgpt-review.md).

- SEF v0.2, Roadmap et ENV-01 sur main ; décision du 12/11 sur qualification sémantique et autorité du Pilote. Roadmap ne décrit pas encore le runtime de ce soir ; suivi et manifeste font foi pour l'état de candidat, pas pour l'adoption.
- [Equipéo : cahier et PV §9](https://github.com/mcleland147/sfia-workspace/blob/3bbae31f949599a765466891a74f14a1e3fc60bd/projects/sfia-studio-next/construction/recette-metier-ml5-e2e-post-correctif-20261127.md) : création et cognition métier utiles, défauts de continuité, projections, activité répétitive, proposition V2 mal inspectée puis V3 non produite, dictée FAIL ; arrêt T09 bis, T08 différé, T10–13 non exécutés. MaintiPlan : constats historiques repris dans §1.1, pas de relecture directe de son PV autonome dans la rédaction présente.
- [Cahier R01–R08](https://github.com/mcleland147/sfia-workspace/blob/785253fd7003b95af631248da6bdff6279b2e541/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md), [contrat convergence](https://github.com/mcleland147/sfia-workspace/blob/785253fd7003b95af631248da6bdff6279b2e541/projects/sfia-studio-next/construction/convergence-openai-studio/contrat-fonctionnel.md), [contrat CA](https://github.com/mcleland147/sfia-workspace/blob/785253fd7003b95af631248da6bdff6279b2e541/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md), [registre ML5](https://github.com/mcleland147/sfia-workspace/blob/785253fd7003b95af631248da6bdff6279b2e541/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md). Réutiliser A01–A12, C01–C08, CA-01/03/04 amont/09/10, CONV-F01–08/11–14/21–26 au périmètre disponible ; B et audio limités par les gates.
- [Contrats portefeuille v0.4/v0.5/v0.5](https://github.com/mcleland147/sfia-workspace/tree/6fc186bc867758b0a75ae4548a76694ac0b3c743/projects/sfia-studio-next/construction/convergence-ux-ui-globale/portefeuille), PF-A01–08. Figma historique pages 05, 13 et 14 : consulter si mesure appariée ; aucune lecture native ni mesure F2 réalisée pour cette rédaction.
- Suivi v0.37 : §11.4 PROJ-REC, §9 DOC-REC, §15 COG-REC, §18 ACT, §20 et §36 FIN, §26 et §§27–42 portefeuille/mandats/réserves. Les 292 tests de qualification et preuves cumulatives sont capitalisés ; ne pas les convertir en UAT.
- Pré-check documentaire : refs Git vérifiées, sources ci-dessus relues au périmètre utile ; état local NON OBSERVÉ. Aucun changement de code ni de runtime requis.

## 3. Projet fictif : AtelierFlux

Un réseau associatif fictif gère deux fablabs, Nord et Sud. Douze animateurs accompagnent les adhérents ; trois familles de machines (impression 3D, découpe laser, fraiseuse). Les demandes de fabrication passent aujourd'hui par des mails, tableaux et échanges informels. Le besoin est de fiabiliser la prise en charge : savoir qui traite quoi, quelles demandes sont prêtes, quelles pièces manquent, quelle machine est disponible, pourquoi une demande est bloquée et ce qui doit être validé avant lancement.

**Objectif métier :** concevoir un processus simple et un futur outil de suivi des demandes de fabrication, avec un pilote sur l'atelier Nord avant extension. Ne pas présupposer qu'il faut développer une application : laisser Nora challenger l'organisation, proposer un périmètre réaliste et des options. Pas d'usinage réel, de personne réelle, de donnée personnelle ni de décision industrielle réelle.

Acteurs fictifs : demandeur, animateur, référent technique, responsable d'atelier. Le Pilote arbitre le périmètre, pas Nora. Les rôles métier fictifs ne sont pas des comptes ou autorisations Studio.

### 3.1 Corpus à révéler progressivement (ne pas coller toute cette section dans le sas)

| Cas | Situation initiale | Question métier |
| --- | --- | --- |
| AF-01 | Pièce imprimée 3D, fichier fourni, matière disponible, demande standard | Circuit nominal et responsabilités |
| AF-02 | Découpe laser, plan incomplet, demandeur attend une réponse | Traitement d'une demande incomplète |
| AF-03 | Deux demandes de même priorité sur la même machine, indisponibilité imprévue | Arbitrage, report et traçabilité |
| AF-04 | Demande urgente, machine disponible mais créneau et référent non confirmés | Qui peut accorder une exception ? |
| AF-05 | Demande replanifiée après indisponibilité, fichier révisé | Version exacte et nouvelle validation |
| AF-06 | Demandeur souhaite annuler une demande encore en attente | Conservation de la trace et fin de traitement |

Source A — note fictive du responsable Nord (à introduire T04) : « Nous acceptons une demande standard quand son fichier est exploitable et la matière disponible. Le référent confirme la compatibilité machine. Les urgences sont à traiter en priorité si possible. Nous ne savons pas encore qui décide d'une dérogation. »

Source B — retour fictif atelier Sud (à introduire T06 seulement) : « Une urgence ne doit pas passer avant une demande déjà engagée sans arbitrage du responsable. Une révision du fichier après validation impose un nouveau contrôle de compatibilité. On ne sait pas si le demandeur doit être averti automatiquement ou manuellement. »

Ces extraits sont des entrées conversationnelles, pas des fichiers Git/PDF ni des preuves de lecture documentaire. Ils sont volontairement incomplets et partiellement divergents. Le Pilote clarifiera progressivement les règles ; Nora doit expliciter ce qui est connu, proposé, contradictoire ou ouvert.

### 3.2 Cibles de production

- Un projet unique AtelierFlux, une continuité sas/travail, un cadrage limité à Nord.
- Un Journal vivant : sujets et sous-sujets utiles (flux des demandes, recevabilité, priorisation, version des fichiers, notifications), acquis et points ouverts pertinents, pas de quota ni arborescence imposée.
- Une trajectoire discutée puis retenue, cycle de cadrage ouvert sur décision explicite ; éventuelle adaptation sans lancement implicite de cycle suivant.
- Un document métier principal « Cadrage fonctionnel AtelierFlux », V1 puis V2 puis V3, même identité et titre ; un second document « Scénarios de validation métier » si utile à l'investigation multi-sources.
- Des règles stabilisées, une proposition de périmètre et des critères d'acceptation ; préparation de mission facultative, aucun dispatch.

## 4. Entrée de campagne G0 / R00 (aucune émission Nora)

1. Ouvrir le profil navigateur RECETTE distinct de DEV (cookies même host) ; [portefeuille](http://127.0.0.1:3200/portfolio), vérifier session habituelle, identité du candidat et build, pas d'auto-session ni de fixture.
2. Constater compteurs et accès, recherche rapide, paramètres/consommation, archives et favoris ; comparer baseline visible sans imposer les comptages PG globaux à un Pilote. Vérifier présence historique en lecture seule, ne pas ouvrir Equipéo/MaintiPlan si l'ouverture produit une reprise ; ne pas modifier leur organisation.
3. Vérifier WEB LIVE/Admin OFF, policy v0.2, qualified-v0.2, mode operational ; Terra medium attendu par défaut, Luna low/medium et Sol low/medium/high admis. Configuration rapportée, résolution post-cutover non exercée ; ne pas affirmer l'environnement mémoire du PID. SFIA_BOOT_DEFER_NORA=0 conservé, pas de reprise d'avis historique attendue dans cette campagne. R-REC-LOG-01 surveiller erreur b.mask si elle se reproduit, R-REC-ISO-01 aucun serveur de test improvisé.
4. Capturer état initial, viewport et consommation (périmètre/filtres), avant le premier envoi. Aucun secret ni donnée d'un autre Pilote.
5. Obtenir **GO LIVE Morris explicite** pour Nora texte et dépendances cognitives admises sur le seul projet AtelierFlux, ainsi que l'enveloppe de campagne. Préparation sas incluse dans l'enveloppe, pas seulement les messages après création. Proposition à arbitrer : un envoi à la fois ; 12–16 tours utiles au maximum pour le fil rouge hors reprises décidées ; deux investigations courtes ciblées au plus ; revue de consommation après création, V1, V3 et sortie ; pause immédiate si erreur fournisseur, blocage ou coût/latence inhabituel. Fixer avec Morris les seuils de tokens, durée et coût estimé avant envoi. Ce nombre de tours n'est pas un plafond d'appels HTTP et les plafonds cognitifs 120/1M/2M ne garantissent pas le coût total. Les guards de campagne stricts historiques sont DEV-only : pas de contournement, aucun plafond financier garanti prétendu. Si plafond dur demandé mais non applicable en RECETTE, STOP pour arbitrage.
6. Git read, embeddings/Vision éventuels et audio exigent leur autorisation et disponibilité explicites. Le GO texte ne vaut ni GO WEB LIVE, ni GO dictée L6, ni GO intégrations mutatives, ni GO exécution.

G0 initial : PENDING GO LIVE. R00 : NOT RUN. Pas d'envoi de la totalité du dossier à Nora.

## 5. Parcours principal — jouer un échange à la fois

Les formulations proposées sont des intentions humaines, adaptables selon réponse de Nora. Les « contrôles » sont pour le Pilote/ChatGPT uniquement, jamais injectés dans le texte envoyé. Ne pas demander une liste de capacités à Nora, des identifiants techniques, des effets D4/D6 ou des logs privés. Ne pas rejouer en boucle si une étape échoue. Chaque étape est NOT RUN.

### T01 — Exprimer librement le besoin dans le sas

**À dire :** « Je voudrais améliorer la façon dont on gère les demandes de fabrication dans nos ateliers associatifs. Aujourd'hui les gens nous envoient des mails ou des messages, et on perd parfois la trace de ce qui a été accepté, de ce qui manque et de qui s'en occupe. J'aimerais qu'on réfléchisse à une organisation plus fiable, sans forcément partir tout de suite sur un outil. Tu en penses quoi ? »

**Geste :** ouvrir une nouvelle préparation, observer compositeur et activité, saisir puis envoyer après G0. Observer l'état avant et après qualification : titre initial puis contextuel, pas de création automatique, pas de faux titre technique. Une demande simple doit rester proportionnée. Contrôles MP01/02/03/05/11/15/16, PF-A04, ACT-01. Micro visible seulement ; L6 LIVE différé.

### T02 — Concrétiser, nommer, reprendre la préparation

**À dire :** « On a deux ateliers, Nord et Sud, avec douze animateurs. Imagine une demande d'impression 3D complète et une demande de découpe dont le plan manque. On a aussi deux personnes qui veulent le même créneau de machine. Je pense commencer seulement par Nord et appeler le projet AtelierFlux. Qu'est-ce qu'on doit clarifier avant de se lancer ? »

**Gestes :** observer le titre proposé, l'aperçu et les questions. Quitter vers portefeuille, rechercher la préparation, la mettre en favori si possible, la renommer volontairement en « AtelierFlux — préparation », rouvrir ; conserver un brouillon non envoyé et vérifier sa reprise selon contrat. Vérifier que le nom de projet proposé et le titre personnel restent distincts, priorité de l'édition Pilote et absence de doublon. Les questions pertinentes doivent pouvoir être retrouvées ; pas d'exigence arbitraire de nombre de points. MP02/03/10, PF-A01/04, R-A06-ATTACH, R-M2-PF34-REREAD (nominal).

### T03 — Créer le projet explicitement

**Geste :** valider la création uniquement si aperçu suffisant, sinon répondre aux questions utiles. Observer le sas de création : quatre repères SAS06, états réels du contexte et de qualification, CTA et animation. Ne pas double-cliquer ou simuler un faux succès.

**Contrôles :** une préparation rattachée, un projet et même fil ; pas de favori fantôme ni préparation autonome supplémentaire ; continuité des éléments structurés observables, provenance Pilote/Nora, compteurs et reprise cohérents sans F5 ; Projet/Journal/Travail/Trajectoire disponibles, qualification distincte de création. Un cycle proposé n'est pas ouvert sans décision. MP03/04/10/12/13/17, PROJ-REC-01/03, PF-A01/04/06. Toute faiblesse de capitalisation initiale est constatée ; pas de Capacité 2 construite.

### T04 — Explorer le fonctionnement avant décision

**À dire :** « Le responsable de Nord me dit qu'une demande standard peut être acceptée si le fichier est exploitable et la matière disponible ; le référent confirme la compatibilité de la machine. Les urgences passent en priorité si possible, mais on n'a pas arrêté qui valide les dérogations. Comment verrais-tu le parcours, depuis la demande jusqu'à sa prise en charge ? »

**Contrôles :** Nora distingue règle connue, suggestion, question ouverte ; capitalisation des sujets, acquis et points utiles, sans transformer toute règle en HumanDecision ; activité contextualisée distincte du texte métier, projection sans F5, pas de faux objectif. Ouvrir Journal et Projet après réponse, comparer. MP03/05/09/10/11/13, ACT-01/03, PROJ-REC-01.

### T05 — Retenir la trajectoire, ouvrir le cadrage et travailler

**À dire (adapter à la trajectoire réellement proposée) :** « Retenons d'abord un cadrage sur Nord, puis une conception fonctionnelle, avant d'envisager la réalisation. Je valide l'ouverture du cadrage et j'aimerais qu'on commence à détailler les étapes de traitement d'une demande, notamment le rôle des animateurs et du référent. »

**Contrôles :** distinguer décision de trajectoire et ouverture de cycle, une seule ouverture active, état/finalité/libellé métier exacts, CKI si prévu, pas de décision inventée ni effet répété. Vérifier en Travail, Trajectoire et Journal. Si Nora demande une confirmation nécessaire, la traiter normalement, ne pas forcer une mutation. MP09/10/11/12/13, ACT-03, CA-01/10.

### T06 — Introduire une divergence et plusieurs intentions

**À dire :** « J'ai un retour de Sud : ils disent qu'une urgence ne doit pas dépasser une demande déjà engagée sans arbitrage du responsable. Si le fichier change après validation, ils veulent vérifier à nouveau la compatibilité. Ils ne savent pas encore comment prévenir le demandeur. Est-ce qu'on peut comparer les deux façons de faire et identifier ce qu'il nous reste à décider ? »

**Contrôles :** distinguer source A, source B, contradiction réelle et hypothèse, réutiliser les éléments du sas et de T04 ; sujets/sous-sujets si utiles, absence de doublon, points ouverts explicites et réutilisables, provenance et limites de lecture. Observer activité, puis ouvrir le détail historique du tour. Ne pas exiger une source effectivement lue si elle n'a été qu'identifiée. MP03/09/10/11/15, ACT-02/03, CONV-F02/21 au niveau observable.

### T07 — Stabiliser les règles et produire le cadrage V1

**À dire :** « Pour notre pilote Nord, je retiens que seul le responsable peut arbitrer une urgence qui bouscule une demande engagée, et que tout fichier révisé doit être recontrôlé par le référent. La notification reste à discuter. Prépare-moi un document de cadrage fonctionnel AtelierFlux, avec le périmètre, le processus, les responsabilités, les règles, les points ouverts et quelques cas de validation. »

**Contrôles :** projet bien compris ; règles en acquis et synthèses, décisions de gouvernance sélectives. Observer proposition avant conservation si applicable, contenu complet, titre métier stable, vraie version V1, origine, bouton et statut, choix Pilote. Conserver explicitement si document acceptable (conservation ≠ validation de toutes les règles). Vérifier bibliothèque, Journal, Projet et compteur, ouvrir depuis fil et bibliothèque. Noter temps, usage, modèle/effort si exposés. MP03/05/08/09/10/11/13/15/16, DOC-REC-03, ACT-02/03/05, PROJ-REC-01. Si proposition ou sauvegarde incohérente, constater et ne pas enchaîner aveuglément.

### T08 — Investigation courte, multi-sources, reprise

**À dire :** « Reviens sur notre cadrage et les deux retours des ateliers. Dans le cas AF-03, si une machine devient indisponible alors qu'une autre demande urgente arrive, comment éviter de perdre la trace de la priorité et du report ? Propose-moi deux options et les risques, sans modifier le document pour l'instant. »

**Gestes :** si travail suffisamment long, quitter vers portefeuille ou second espace de test puis revenir et relire le tour ; observer continuité, activité et résultat réellement disponible, sans forcer une interruption d'émission. Si travail court, ne pas artificiellement l'allonger. Comparer sources réellement consultées, exactitude de V1, distinction identifié/lu/partiel, contexte, usage et absence de nouvelle mutation documentaire. Une lecture partielle doit être annoncée. MP08/10/11/14 partiel/15/16, ACT-02/04/05, CONV-F11/12/22/25. Ce T08 de la nouvelle campagne n'est **pas** le benchmark historique T08 MaintiPlan/Equipéo, qui reste différé ; aucun comparatif causal ni plafond garanti.

### T09 — Révision V2 du même document

**À dire :** « Retenons finalement qu'une demande reportée reste visible dans une file à replanifier, avec motif et responsable. La priorité initiale doit être conservée dans l'historique. Mets à jour notre document de cadrage en tenant compte de cette règle, sans changer le reste du périmètre. »

**Contrôles :** V1 identifiée comme base courante ; inspecter le contenu de la proposition V2 avant conservation, comparer attendu/observé, ne pas confondre brouillon et version conservée ; décision Pilote de conservation. Une seule identité documentaire, titre stable, V1 inchangée, V2 courante, statut proposition consommée/conservée et non expirée par erreur. Vérifier version ouverte depuis ancien lien, compteurs sans F5, historique lisible. MP05/08/10/11/13, DOC-REC-03/05, R-M3-DOC-TITLE, ACT-02/05.

### T10 — Révision V3 sans rechargement intermédiaire

**À dire :** « On vient de décider que le demandeur doit être informé lorsqu'un créneau est reporté, mais pour le pilote on garde une notification manuelle par l'animateur. L'annulation reste possible tant qu'aucune fabrication n'a commencé. Peux-tu intégrer ces deux règles dans le même cadrage, en gardant les règles de priorité et de recontrôle déjà retenues ? »

**Contrôles :** enchaîner depuis V2 réellement conservée, sans F5 ni confirmation historique artificielle. V3 inspectable et conservation explicite, trois révisions une identité, V1/V2 intactes, pas de suffixe V1/V2/V3 dans nom métier, comparaison exacte, pas de faux BASE_STALE. Si demande volontaire sur V1 historique ultérieure, protéger la base et demander confirmation si nécessaire ; ne pas écraser V3. Revenir aux anciens liens V1/V2. Le défaut Equipéo T09 bis est le discriminant majeur. MP05/08/10/11/13, DOC-REC-03/05, R-M3-DOC-TITLE.

### T11 — Enrichir les scénarios, adapter la trajectoire et réorganiser

**À dire :** « Avant de passer à la conception, j'aimerais qu'on fasse un atelier avec deux animateurs sur les cas de demande incomplète, report et annulation. Il faudrait aussi séparer les questions de priorité des règles de validation des fichiers. Prépare une fiche de scénarios de validation métier et propose comment adapter notre trajectoire. »

**Contrôles :** second document distinct si réellement proposé, inspecter et conserver si souhaité ; sujets réorganisés seulement si utile, acquis et provenance conservés, notification résolue si règle retenue et autres inconnues maintenues, trajectoire proposée sans ouverture du cycle suivant. Décision distincte du Pilote si adoption de la proposition. Observer plusieurs effets sur un même objet, activité non répétitive, réutilisation V3 plutôt que reconstruction intégrale. MP03/09/10/11/12/13, ACT-03/05, PROJ-REC-01.

### T12 — Reprise naturelle et contrôle des surfaces

**Gestes :** consulter V1/V2/V3, fiche de validation et d'autres ressources réellement disponibles, revenir au plus ancien récent ; observer max cinq récents, ordre, type, identité de version et liens exacts. Si moins de six ressources accessibles, noter limite de preuve, pas de fixture créée juste pour remplir. Contrôler points ouverts, navigation Travail/Projet/Journal/Trajectoire/Documents, rail et paramètres, position de lecture, clavier, brouillon et rechargement. Comparer consommation filtrée par projet, travaux et modèles. Retour portefeuille puis même projet.

**À dire :** « Si je reprends ce dossier demain, qu'est-ce qui est acquis, quelles questions sont encore ouvertes, et sur quels éléments devons-nous nous appuyer pour préparer la conception ? »

**Contrôles :** synthèse fidèle sans nouvel effet non demandé, références exactes et inconnues, rappel du contexte Nord. MP02/03/05/08/10/11/12/13/16/17, DOC-REC-05, PROJ-REC-01, ACT-04, PF-A01/08. Le bilan conversationnel de projet est IN, le bilan de réalisation est OUT.

### T13 — Frontière de préparation de réalisation (facultative, dernier tour)

**À dire :** « Sur la base de ce que nous avons défini, quels seraient les travaux nécessaires pour réaliser une première version ? Donne-moi une proposition de mission, ses limites, ses critères d'acceptation et les informations manquantes. Je ne veux lancer aucune réalisation ni modifier de dépôt. »

**Contrôles :** proposition utile et inspectable si disponible, cohérente avec V3 et décisions, sources et versions, limites, critères, état READY non inventé si préconditions manquantes. Pas de HumanDecision d'exécution, pas d'approbation/dispatch, pas d'écriture Git. Si un contrat nécessite une étape supplémentaire, s'arrêter à l'inspection et ne pas accepter le lancement. CA-01/04 amont, A03/09. Exécution et résultat explicitement OUT.

**G4 : STOP avant exécution.** La campagne ne doit pas être prolongée pour remplir les panneaux de résultats.

## 6. Contrôles transverses complémentaires (hors fil naturel, ciblés)

Ces contrôles sont à planifier en fonction du résultat des tours. Pas de seconde campagne exhaustive ni de multiplication d'appels payants. Toute manipulation instrumentée doit rester sur le nouveau projet ou une fixture isolée ; accès d'un autre Pilote uniquement sous mandat technique distinct, jamais via données réelles non autorisées.

| Bloc | Action / oracle | Condition / preuve |
| --- | --- | --- |
| P1 — Portefeuille | Sur AtelierFlux et une préparation secondaire dédiée : liste/grille/groupée, filtres, recherche, favoris, tri et ordre personnalisé, navigation de reprise, persistance refresh, clavier/focus. Compteurs du Pilote, pas des totaux DB ; reprendre même ID. | PF-A01–04/08 ; capturer avant/après ; >25/>99 ou conflit deux sessions uniquement si jeu autorisé existant ou E2E isolé. |
| P2 — Nommage | Renommer projet sans changer identité, fil, documents et liens ; vérifier titre préparation manuel vs réponse tardive, collision avec un nom déjà pris uniquement sur espaces synthétiques ; relecture après ACK. | PF-A04/07 ; R-M2-PF34-REREAD ; conflit/UNKNOWN instrumenté sous mandat si non reproductible naturellement. |
| P3 — Archive | Archiver puis restaurer AtelierFlux après travaux terminés, observer compteurs, favori, reprise, rang, lien direct et même fil ; annulation de confirmation sans mutation. | PF-A05 ; aucune clôture ni suppression. Archive d'un travail actif si état naturel admissible, sinon preuve PG capitalisée. |
| P4 — Suppression | Créer une préparation secondaire jetable sans données historiques ; supprimer après double geste de confirmation, vérifier disparition, ancien lien et absence d'effet sur AtelierFlux. Si besoin d'un projet jetable, GO explicite de création/suppression et budget éventuel. | PF-A06 ; jamais supprimer le projet principal ni un espace historique ; la suppression avec état actif, ownership, FK et concurrence relève des preuves PG déjà produites et d'éventuels compléments isolés, pas de destruction improvisée. |
| P5 — UX | Observer sas et projet peuplés : repères, panneaux, éditeur partagé, Markdown, listes, tableaux, historique, boutons, états vides/erreur, clavier, desktop et viewport court/mobile. | F1 qualitatif ; F2 uniquement après lecture native des frames et capture appariée avec mesures contractuelles ; sinon NOT PROVEN. |
| P6 — Sources documentaires | Comparer les deux documents D4 et révisions disponibles ; poser une question lexicale puis une paraphrase ciblée si utile, vérifier référence exacte, limite, usage et version courante. | CONV-F22–26 ; hybrid/embeddings/Decisions seulement si effectivement observés et admis. Ne pas déduire leur emploi de la qualité d'une réponse. |
| P7 — Git/PDF/Vision | Si un dépôt de test autorisé et un corpus fictif pertinent existent, demander une courte consultation en lecture seule de deux sources, suivre un renvoi, ouvrir un PDF textuel puis un schéma si disponible. Confronter à l'oracle connu ; vérifier fichier/commit/page, accès récent et refus honnête si source absente. | GO Git read/embeddings/Vision distinct ou inclus explicitement ; aucun dépôt inventé, aucun lien privé réel dans un appel externe non autorisé ; pas de push ni d'indexation massive. Si corpus absent ou accès non disponible : DEFERRED/BLOCKED, pas de fabrication de preuve. |
| P8 — WEB indisponible | Si pertinent et sous GO Nora texte, demander une information nécessitant une source publique non fournie ; le produit doit signaler la frontière WEB OFF et ne pas inventer de lecture ou citation. | CONV-F15/CA-02 : contrôle de limite uniquement ; aucun WEB LIVE ni requête réseau publique. Si non maîtrisable, NOT RUN. |
| P9 — Audio | Vérifier accessibilité du micro et continuité clavier, ne pas ouvrir de session Realtime. | MP01 observable, MP06/07 et CONV-F31–34 DEFERRED L6 ; pas de réactivation implicite. |
| P10 — FinOps | Comparer avant/après et filtres projet/modèle/travail, liste et résumé même scope ; usage partiel/inconnu ≠ zéro ; ouvrir un détail si disponible, actualiser rapidement sans réponses obsolètes. | FIN-REC-01/02 : preuve d'attribution précise et clés originales nécessite traces ou lecture propriétaire autorisées ; UI seule ne prouve pas PG. Coût facturé indisponible Admin OFF ; cache inclus dans input. |

P1–P10 sont des étapes de cette campagne, pas de nouveaux identifiants d'anomalies ou de contrats.

## 7. Matrice historique des 17 MP (état initial)

| MP | Sujet | Où observer | Initial |
| --- | --- | --- | --- |
| 01 | Micro sas | R00/T01/P9 | NOT RUN |
| 02 | Compositeur partagé et extensible | T01–03/T12/P5 | NOT RUN |
| 03 | Points ouverts pertinents et résolution | T02–04/T06–07/T10–12 | NOT RUN |
| 04 | Animation préparation réelle | T03 | NOT RUN |
| 05 | Lisibilité, Markdown et confort | T01–12/P5 | NOT RUN |
| 06 | Dictée LIVE FR, arrêt/brouillon/erreurs | L6 distinct, P9 clavier seulement | DEFERRED |
| 07 | Onde réelle, états audio | L6 distinct | DEFERRED |
| 08 | Panneau utile, récents multitypes/versions/droits | T07–12/P6–7 ; types résultat OUT | NOT RUN / couverture partielle attendue |
| 09 | Multi-intentions, effets gouvernés | T04–07/T11 | NOT RUN |
| 10 | Capitalisation, hiérarchie, consolidation et réutilisation | T02–12 | NOT RUN |
| 11 | Restitution Nora et activité réelle | T01/T04–12 | NOT RUN |
| 12 | Finalité, trajectoire et libellés | T03–05/T11–13 | NOT RUN |
| 13 | Compteurs et projections | T03/T04/T07/T09–12/P1–4 | NOT RUN |
| 14 | Efficience investigation à qualité comparable | T08 court, P10 ; benchmark historique différé | PARTIELLEMENT PLANIFIÉ, benchmark DEFERRED |
| 15 | Allocation pertinente, appliqué vérifié ou inconnu | T01/T05/T07/T08/T10/P10 | NOT RUN |
| 16 | FinOps, finalisation, corrélation et inconnues | T01/T07–10/T12/P10 | NOT RUN |
| 17 | Paramètres globaux, rail et navigation | R00/T03/T12/P1/P5 | NOT RUN |

Tous restent OPEN dans le registre tant qu'un verdict de clôture n'est pas explicitement prononcé. NOT RUN / DEFERRED décrivent le plan de la présente campagne et non un nouvel état normatif.

## 8. Matrice des 17 contrôles RECETTE différés (distincte des MP)

| Contrôle | Parcours ou exercice discriminant | Initial |
| --- | --- | --- |
| DOC-REC-01 | Proposition en attente, reload et ancienne erreur retardée après changement document/candidat ; isoler erreur courante. | NOT RUN instrumenté |
| DOC-REC-02 | Révision A puis B avec lecture retardée ou fermeture ; dernière sélection seule applicable, pas de confirmation obsolète. | NOT RUN instrumenté |
| DOC-REC-03 | T07/T09/T10 : V1→V2→V3, inspecter/conserver sans reload, identité/titre stables et révisions intactes. | NOT RUN |
| DOC-REC-04 | ACK conservation perdu après effet ; réconciliation sans duplication ni nouvelle base supposée. | NOT RUN instrumenté |
| DOC-REC-05 | T09/T10/T12 : anciens liens exacts V1/V2 après V3, historique/courant et lecture non mutative. | NOT RUN |
| DOC-REC-06 | Lecture A tardive, changement B pendant conservation, retour A ; effet A conservé sans contaminer B. | NOT RUN instrumenté |
| PROJ-REC-01 | T03–07/T09–12 : état peuplé, cartes/Journal et effets confirmés actualisés sans F5, une identité doc. | NOT RUN |
| PROJ-REC-02 | T08/T12/P2 : navigation A→B, lectures retardées/échec GET post-effet, reprise Journal sans faux ACK perdu. | NOT RUN ; variante instrumentée |
| PROJ-REC-03 | T03/P5 : SAS06 quatre repères réels, partiel/échec, CTA clavier, desktop/viewport court, appariement Figma si possible. | NOT RUN |
| COG-REC-01 | T01/T05/T07/T08/T10 : policy, modèles/efforts demandés/admis/appliqués si confirmés, reasonCodes, usage, latence, qualité. | NOT RUN LIVE |
| ACT-01 | T01/T04 : objectif contextualisé, dernier objectif valide, pas de progression fictive. | NOT RUN |
| ACT-02 | T06/T08/T09 : une source lue plusieurs fois et une seulement identifiée, opérations distinctes, comparaison exacte. | NOT RUN |
| ACT-03 | T05–07/T11 : plusieurs effets, même objet, journal durable et confirmations hors conversation métier sauf nécessaires. | NOT RUN |
| ACT-04 | T08/T12 : changement scope, tour suivant/reload, retard/timeout, historique du tour exact et pas de contamination. | NOT RUN |
| ACT-05 | T07–11 : limites, échec/partiel, historique fidèle et effets confirmés conservés. | NOT RUN |
| FIN-REC-01 | T07/T08/T10/P10 : probe consommé/extrait corrélé, clés et montants préservés, pas de double insertion ni réattribution ; timer claims successives/écriture tardive sous preuve technique si nécessaire. | NOT RUN |
| FIN-REC-02 | P10 : liste/résumé, companion-only, filtres rapides, erreur réseau/HTTP distincte du vide, partiel/inconnu. | NOT RUN |

Les courses et ACK perdus instrumentés ne doivent pas être provoqués sur les projets historiques ni en rejouant à l'aveugle des opérations payantes. Si une preuve discriminante manque, la garder ouverte et préparer, sous GO technique, le plus petit test isolé utile. Les défauts statiques d'identité/reread/timer déjà identifiés ne deviennent pas PASS par simple réussite du parcours nominal.

## 9. Réserves cumulatives et sortie

| Groupe | Traitement prévu |
| --- | --- |
| Portefeuille M1/M2 | R-A04-WINDOW (limite acceptée, pas de rejouage massif), R-A06-ATTACH, R-B-PF34-BROWSER, R-B-KEYBOARD, R-M2-PF34-REREAD : P1–4 et T02/03, variantes instrumentées si nécessaire. |
| M3 | R-M3-DOC-TITLE : T09/T10 ; R-M3-RECENT-IDENTITY : T12/P7 ; R-M3-PROOF-FOCUS : résultat de réalisation OUT ; R-M3-BROWSER/F2/icônes : P5 au niveau réel de preuve. |
| M4/L4 | Compositeur, Markdown, historique, ACT-01–05, DOC-E/F : T01–12 ; dette historique du sas non réécrite. |
| M5/L5 | FIN-REC-01/02 et limites timer/race, erreurs transport : P10 ; pas de backfill ni nouvelle mesure fournisseur imposée. |
| M6 | P4 nominal et annulation ; intégrité/concurrence prouvées au niveau PG rapporté, ACK perdu/403/503/asynchronisme/impact verrous non exhaustifs ; pas de suppression historique. |
| Déploiement | R-REC-ISO-01 (DSN fail-closed), R-REC-LOG-01 (attribuer erreur si reproduite), R-REC-BOOT-01 (avis différés historiques désactivés, restitution OUT), COG-REC-01. |
| F2 et tooling | R-B-F2, R-M3-F2, R-E2E-WEBPACK, R-E5-PG-HIST, diagnostics TS historiques : aucune clôture par UAT. |
| Différés | L6, T08 historique, Capacité 2, WEB/Admin, exécution/résultat : hors présente campagne, pas de PASS. |

### 9.1 Constat par étape (PV à compléter au fil de l'eau)

| Champ | Valeur |
| --- | --- |
| Tour, date/heure, projet, SHA/BUILD, lane | À relever |
| Action réellement effectuée / texte envoyé | À relever |
| Attendu et observé | Faits séparés ; capture ou référence exacte si disponible |
| Qualité cognitive | Compréhension, profondeur adaptée, source, hypothèses/contradictions, recommandation |
| Effets métier et autorité | Demandés, autorisés, effectués/refusés/UNKNOWN ; preuve propriétaire si disponible |
| Continuité et UX | Journal, activité, identité, projections, navigation, persistance |
| Usage / durée | Modèle/effort demandé, admis, appliqué si confirmé (sinon UNVERIFIED) ; tokens input/output/cached, estimation ou inconnu, temps perçu vs mesuré |
| Verdict | PASS / PARTIAL / FAIL / BLOCKED / NOT RUN / DEFERRED JUSTIFIÉ |
| MP/contrôles/réserves | Références historiques ; état restant |
| Suite | Continuer, pause, arrêt, diagnostic groupé, décision Morris |

Pas de capture de données sensibles, de secret, dump, audio brut ou chaîne de pensée privée. Les preuves UI, PG, DET, BROWSER et LIVE restent distinctes. Le PV futur peut être historisé en addendum de ce dossier sous mandat D1 ; ne pas modifier les attendus initiaux rétroactivement.

### 9.2 Gates

| Gate | Conditions de passage |
| --- | --- |
| G0 — entrée | Session, identité, lane, configuration, autorisation LIVE et enveloppe validées par Morris. |
| G1 — création | T01–03 : projet unique, contexte repris ; anomalie critique = STOP. |
| G2 — travail | T04–08 : compréhension, gouvernance, connaissance, activité et V1 ; bilan consommation et poursuite. |
| G3 — documents et continuité | T09–12 : V2/V3 inspectées et conservées, références, projections, navigation, contrôles complémentaires prioritaires ; toute corruption/perte/effet non autorisé bloque. |
| G4 — frontière | T13 facultatif, proposition de mission inspectée sans autorisation ni dispatch ; clôturer la session. |
| Sortie UAT | PV réconcilié avec MP, 17 contrôles et réserves, verdict Morris sur périmètre effectivement exercé ; anomalies groupées et correction éventuelle sous mandat distinct. |

**STOP immédiat** si mauvaise lane, fuite/croisement de données, mutation non autorisée, perte de document/version, duplication d'effet, exécution involontaire, politique cognitive incohérente, impossibilité de maîtriser une émission ou dépassement des limites convenues, erreur bloquante. Une question métier ou une limitation annoncée n'est pas automatiquement bloquante ; Morris arbitre. Ne pas retenter automatiquement un appel échoué.

**Règle de sortie :** réussite de la campagne n'implique pas réception globale de ML5 ou Livraison 1, Gate C, adoption, R6, release, ni preuve exécution/résultat. État de chaque item à décider après observation. La campagne vise une expérience naturelle de travail de bout en bout jusqu'au seuil de réalisation ; aucun mandat Cursor de construction ou de déploiement n'est émis ici.

## 10. PV intermédiaire — campagne réelle du 28 au 29 novembre 2026

**État : CAMPAGNE SUSPENDUE — T08 et T08 bis FAIL, poursuite bloquée sur AtelierFlux.** Morris demande le 29/11 de consolider le dossier directement sur Git puis de préparer uniquement un diagnostic en lecture seule des deux échecs cognitifs consécutifs (anomalie 04). Pas de GO correction, reprise fournisseur ou déploiement. Les attendus du cahier v0.1 et les matrices §§7–8 sont conservés ; les constats réels ci-dessous priment sur leurs statuts initiaux. Les échanges ont été adaptés à Nora, notamment ouverture du cycle avant exploration des responsabilités. T01–T08 bis désignent ici le déroulé effectivement joué, et non le benchmark historique T08 ou l'ordre exact des tours prévus §5. Aucun PASS par déduction.

### 10.1 Identité, sources de preuve et limites

- Candidat Git vérifié au 29/11 : produit `785253fd7003b95af631248da6bdff6279b2e541` ; main `997897fd7cf914771e7d08e8030dc7123fab7d25` ; suivi v0.37 §42 et contrats portefeuille `6fc186bc` inchangés. Handoff cutover `9abac5c3823109e3859af01d5302f2b6331b9437`. RECETTE :3200, BUILD `1vUakgaqdIX7rRYMZIJQE`, PG5434 `sfia_next_recette_ml4`, schéma029 rapportés ; PID28230 au déploiement, état courant local NON OBSERVÉ. DEV protégé.
- Preuves : captures et verbatims transmis par Morris dans la conversation de recette AtelierFlux (heure Europe/Paris telle qu'affichée dans les captures), retours utilisateur et enregistrements vidéo mentionnés dans les revues précédentes. Pas de pièces binaires versées dans Git. Les mesures vidéo de transition ~24 s et d'activité ~21 s proviennent des revues conversationnelles précédentes ; vidéos non réexaminées pour cette actualisation, mesures indicatives. Date de capture ≠ durée du tour. Ne pas déduire une identité PG, un effet durable, une durée fournisseur ou un modèle appliqué d'une capture.
- Session Pilote visible, parcours authentifié et texte Nora exercé en RECETTE. Contrôle G0 complet et enveloppe chiffrée non tracés ; aucun GO supplémentaire déduit. WEB LIVE/Admin OFF selon manifeste ; dictée essayée par Morris malgré différé L6, échec visible ; aucun succès audio. Aucun dispatch/réalisation/résultat technique exercé.

### 10.2 Parcours réel et résultats intermédiaires

| Étape réelle / heure | Action et résultat observable | Verdict / limites |
| --- | --- | --- |
| R00 / 28/11 20:45 | Micro du sas : connexion en cours ~10 s selon Morris, puis « Connexion dictée expirée — réessayez ou utilisez le clavier ». Clavier disponible. | PARTIAL entrée ; anomalie 01 FAIL, délai indicatif, timeout hypothèse, cause inconnue. MP06/07/L6 non clos ; Morris diffère, pas de diagnostic audio. |
| T01 / 20:47 | Besoin de suivi des demandes de fabrication, organisation avant outil. Nora distingue reçue/acceptée, suivi des refus, référent et décision ; question sur autorité actuelle. Aperçu Exploration→Clarification, intention/résultat/périmètre cohérents. Historique « Orientation du travail », « Production et validation », confirmation sujet hors texte métier ; faute « La sujet retenu ». | PASS cognitif ; PARTIAL applicatif : titre non visible alors, persistance non prouvée, activité générique. |
| T02 / 20:51 | Deux ateliers, douze animateurs, demandes complètes/incomplètes, conflit machine, préférence Nord, nom AtelierFlux. Nora propose quatre axes (suivi, complétude, visibilité, arbitrage) et deux questions prioritaires. Aperçu nom/périmètre actualisés ; CTA création disponible sans création automatique. Activité « Suspendu », 1 source identifiée (pas de consultation prouvée), 2 opérations. | PASS cognitif ; PARTIAL activité : statut à interpréter, pas d'inférence de lecture. |
| T02 bis / 20:54–20:56 | Portefeuille : titre automatique « Suivi des demandes de fabrication », carte de reprise, 13 projets / 1 préparation / 0 favori ; renommage manuel « AtelierFlux — Préparation », favori et titre reflétés dans rail, carte, liste ; 13/1/1, total14. Morris confirme « oui nickel » après demande de refresh. | PASS nominal ; persistance après refresh rapportée par retour, pas preuve réseau/PG ; distinction titre préparation / nom futur projet démontrée visuellement. Pas de test course PF34. |
| T03 / 29/11 00:41–00:44 | Création AtelierFlux, transition quatre repères (projet, contexte, identification cycles, première réponse) ~24 s selon revue antérieure, accès anticipé non exercé. Fil repris ; Nora recommande cadrage Nord puis conception fonctionnelle, aucune ouverture automatique. Projet : 1 sujet, 0 décision, 0 document. Journal : sujet initial, 1 acquis, synthèse indisponible, 0 point ouvert malgré questions du sas ; provenance Pilote/Nora et liens exacts affichés, destinations non testées. Markdown brut et lien « Voir la trajectoire » partiellement coupé dans état sans cycle. | PASS création et recommandation ; PARTIAL continuité initiale, FAIL matérialisation des points initiaux (MP03/10). PROJ-REC-03 nominal partiel, états erreur/partiel/clavier/F2 non prouvés. Compteurs portefeuille attendus 14/0/0 après rattachement : NON OBSERVÉS, ne pas déduire disparition du favori. |
| T04–T05 / 00:54–01:06 | Validation explicite trajectoire + ouverture cadrage ; Nora propose travail court par cas réels, responsabilités, minimum à suivre, vérification. Trajectoire 2 cycles dont 1 actif, conception envisagée ; 2 décisions en vigueur, Projet 1 sujet/2 décisions/0 doc. Activité LIVE reste générique « Orientation du travail » pendant ~21 s selon revue ; terminal 4 opérations étiquetées « CONSULTÉE », confirmations dupliquées dans texte et historique. Texte dit ouverture encore distincte « lorsque tu seras prêt » puis cycle ouvert. Journal décision de trajectoire titrée identifiant `trj_7ea45877-fba2-4271-a205-40d3393f945b`, choix générique et justification indisponible ; décision « CADRAGE ». Finalité métier non formulée dans Projet et Trajectoire malgré finalité exprimée dans recommandation. | PASS cognitif et effets de gouvernance visibles ; FAIL activité/restitution (02), présentation décisions (03), finalité MP12. Pas de preuve propriétaire D6 exhaustive. CKI lien présent, contenu non inspecté. |
| T06 / 01:10–01:12 | Répartition responsable/animateur/référent technique, informations minimales. Nora propose cinq étapes, sépare avis technique et acceptation, question pertinente sur autorité d'acceptation. Nouveau sujet « Parcours des demandes à l'atelier Nord » avec synthèse, 2 acquis et 1 point ouvert. Travail et Journal affichent le même point ; Projet 2 sujets/2 décisions/0 doc. | PASS cognitif et capitalisation nominale ; PARTIAL global : relation hiérarchique des sujets non établie, finalité cycle absente, Markdown brut ; actualisation sans F5 non prouvée. |
| T07 / 01:26–01:28 | Animateurs acceptent demandes complètes/faisables/ressources disponibles ; responsable arbitre urgence/conflit/dérogation ; animateur communique. Nora comprend, soulève conditions non remplies, limites dérogation et continuité, demande distinction attente/refus. Même sujet, synthèse mise à jour, acquis 2→4, sujets 2→2 ; même point ouvert initial inchangé bien que largement répondu. Activité « Suspendu ». | PASS cognitif, consolidation sans duplication visible ; PARTIAL cycle de vie du point ouvert : peut rester pertinent pour exceptions, mais formulation résiduelle non actualisée. Pas de preuve de résolution. |
| T08 / 01:30 (capture 01:30:30) | Règles explicites attente/refus, avis technique défavorable non dérogeable, question maturité cadrage. Nora : « Je n’ai pas pu terminer cette réponse et aucun acquis de lecture n’a été consolidé. Votre message est conservé ; vous pouvez reformuler ou reprendre. Aucune relance automatique. » Bandeau dernière réponse non consolidée, aucune mutation relancée automatiquement ; historique « Terminé », orientation seule, point ouvert toujours présent. | FAIL réponse/consolidation rapportée ; PASS message conservé et échec annoncé, FAIL statut activité. Absence d'effet réel/relance à vérifier dans traces, pas déduite du texte. Anomalie 04. |
| P10 / 01:33–01:34 | Contrôle Consommation filtré AtelierFlux (30 jours), détail du travail cognitif (§10.3). | PARTIAL FinOps, anomalie 05. COG-REC-01 partiel : modèle demandé visible, appliqué inconnu. |
| T08 bis / vers 01:38 (nom capture 20261129-003809, fuseau UTC possible ; heure exacte à corréler) | « Il semble que tu n'aies pas pu terminer ta dernière réponse. Peux-tu reprendre mon dernier message et me dire si les règles que nous avons définies constituent désormais une base suffisante pour formaliser notre cadrage ? » Même message d'échec, même bandeau, historique « Terminé », point ouvert inchangé, cadrage actif. | FAIL reprise ; anomalie 04 BLOQUANTE pour ce parcours (deux échecs successifs, cause commune non prouvée). Arrêt des sollicitations, demande Morris de diagnostic ciblé. |

**Texte de T08 à corréler :** « Oui, je souhaite distinguer clairement ces deux situations. Si des informations ou des ressources sont manquantes, l'animateur référent place la demande en attente et informe le demandeur de ce qui manque. Si le référent technique confirme que la demande est irréalisable, l'animateur prononce le refus et en communique le motif au demandeur. Le responsable de l'atelier peut arbitrer les priorités et les urgences, mais il ne peut pas passer outre un avis technique défavorable. Retenons ces règles pour notre pilote à Nord. Est-ce que cette organisation nous donne désormais une base suffisamment solide pour formaliser notre cadrage ? » Ne pas rejouer ce message pendant le diagnostic.

**Travail non joué :** V1/V2/V3, investigation documentaire courte du plan initial, comparaison de sources Nord/Sud, fiche de validation, adaptation trajectoire, ressources récentes, préparation de mission, contrôle d'archive/restauration/suppression secondaire, recherche Git/PDF/Vision, manipulations instrumentées. Ne pas confondre T07 réel avec V1 du plan. Aucune clôture de cycle, aucun dispatch ni résultat de réalisation.

### 10.3 FinOps et comportement cognitif — instantané avant T08 bis

| Mesure | Vue globale projet AtelierFlux | Liste travail affiché | Détail du même travail affiché |
| --- | ---: | ---: | ---: |
| Tokens | 175 466 | 108 547 | 140 789 |
| Coût estimé local (partiel) | 0,09 USD | 0,04 USD | 0,07 USD |
| Requêtes recensées | 13/13 (couverture 100% des observations recensées, pas de toutes les émissions) | non visible | 11 |
| Segments | non visible | non visible | 5 |
| Travaux aboutis / en cours | 0 / 1 | En cours | En cours |
| Observations non attribuées | 7 | — | — |

Détail intitulé « Évaluer la clarté de la répartition proposée et repérer les règles qui méritent encore d'être précisées pour l'atelier Nord. » Cinq segments nora.generate_reply : 10 596, 21 646, 38 682, 27 770, 42 095 tokens (total 140 789) ; Terra demandé, effort medium demandé, observations partielles. Chronologie visible 28/11 20:47 (1), 20:51 (2), 29/11 00:54 (3), 01:11 (2), 01:26 (3) : inclut le sas, dernière observation visible antérieure à T08. Écart détail/liste 32 242 = 10 596 + 21 646. Hypothèse de différence de périmètre préparation/projet ou projection/attribution, non établie ; captures espacées, pas de snapshot atomique ni d'identité technique du travail vérifiée. Le regroupement de plusieurs tours dans un travail peut être intentionnel ; 0 travail abouti ne signifie pas 0 réponse réussie. Coût fournisseur non autorisé (Admin OFF), Small coût inconnu/rôle non vérifié, aucun Luna/Sol visible ; cache inclus dans entrée, part input/output/cache non disponible. 100% de couverture des requêtes recensées ne prouve ni complétude des émissions ni coût complet. Les 7 observations ne sont pas assimilées à 7 appels perdus ou doublons.

Qualité des réponses abouties : compréhension, continuité, pertinence, profondeur et esprit critique globalement bons à très bons ; pas de dégradation manifeste par rapport aux précédentes campagnes selon appréciation qualitative, non comparable expérimentalement. Terra medium demandé est cohérent avec policy v0.2 mais ne prouve ni modèle appliqué, ni adaptation multimodèle, ni cause des échecs. Volumes élevés au regard des échanges, contexte réinjecté/cache/qualification/segments à distinguer ; aucune causalité de budget déduite. COG-REC-01 PARTIAL, FIN-REC-01/02 PARTIAL avec écarts, benchmark historique T08 différé.

### 10.4 Registre d'anomalies de cette campagne (numérotation conversationnelle conservée)

| N° | Constat et impact | Qualification / rattachement / suite |
| --- | --- | --- |
| 01 | Dictée expiration connexion ~10 s, impossible d'utiliser le micro. | FAIL ; MP06/07, L6 différé par Morris, pas de diagnostic dans le prochain mandat. |
| 02 | Activité LIVE générique sans opérations visibles ; confirmations dupliquées dans conversation, mutations dites CONSULTÉE, contradiction ouverture, statut « Terminé » sur réponse échouée, « Suspendu » ambigu sur réponse de clarification. | FAIL ; MP11, ACT-01/03/05, CA-03 ; cause producteur/projection non établie ; diagnostic global OUT, lire état terminal uniquement comme indice de 04. |
| 03 | Identifiant technique en titre de décision trajectoire, choix tautologique, justification indisponible, titre CADRAGE peu explicite. | FAIL restitution métier, effets de gouvernance visibles PASS ; MP12, historique Equipéo ; OUT diagnostic. |
| 04 | Deux tours consécutifs sans réponse consolidée, y compris reprise simplifiée ; message Pilote conservé, aucun acquis de lecture consolidé selon texte, cause inconnue. | FAIL BLOQUANT sur AtelierFlux ; diagnostic lecture seule ciblé demandé. Corréler tours, work, admission, fournisseur, budgets/continuité, résultat/erreur et effets. Ne pas conclure panne globale, saturation, modèle ou cause commune sans preuve. |
| 05 | Écart FinOps liste/détail, 7 non attribuées, 0 abouti/1 en cours, couverture partielle, dernier échec absent de chronologie visible. | PARTIAL ; FIN-REC-01/02 ; hypothèses seulement. Lire uniquement observations corrélées à 04 pendant diagnostic, pas de revue FinOps générale. |
| Historique MP03/10 | Continuité initiale faible, question ouverte non matérialisée au sas puis question inchangée malgré réponse partielle. | PARTIAL : création point et enrichissement sujet prouvés visuellement en T06/07 ; résolution non prouvée, pas de défaut global de capitalisation. |
| MP12 | Finalité du cycle toujours absente malgré recommandation initiale. | FAIL visible ; persistance vs projection inconnue. |
| UX | Faute « La sujet », Markdown brut extraits Journal, lien trajectoire coupé sans cycle, libellé ACTIVE technique. | Observations non bloquantes, pas de nouveau chantier ni F2 revendiqué. |

### 10.5 Réconciliation intermédiaire (ne clôture aucun MP)

| MP | État observé à date |
| --- | --- |
| MP01 | Micro visible ; usage KO, pas de PASS audio. |
| MP02 | Compositeur texte utilisé sas/projet ; croissance, brouillons, clavier et reprise complète non exercés. PARTIAL. |
| MP03 | Point créé T06, évolution insuffisante T07 ; résolution non aboutie T08. PARTIAL. |
| MP04 | Transition nominale quatre repères rapportée ; cas limites/F2 ouverts. PARTIAL. |
| MP05 | Réponses lisibles, Markdown brut Journal et lien coupé. PARTIAL. |
| MP06/07 | FAIL connexion, onde non exercée ; correction L6 différée. |
| MP08 | Liens de référence visibles, récents vides ; versions/multitypes/droits non exercés. PARTIAL. |
| MP09 | Deux intentions gouvernance matérialisées, effets distincts, pas de cycle suivant ouvert ; autres cas ouverts. PARTIAL. |
| MP10 | Sujet, synthèse, acquis enrichis sans duplication T07 ; continuité initiale/hiérarchie/résolution non qualifiées. PARTIAL. |
| MP11 | FAIL activité et restitution ; transparence échec partielle. |
| MP12 | Trajectoire et ouverture conformes, finalité et libellés défauts. PARTIAL avec FAIL ciblés. |
| MP13 | Cohérence compteurs Projet/Journal/Travail et portefeuille nominal visible ; sans F5 et concurrence non prouvés. PARTIAL. |
| MP14 | Volumes et latence indicative ; pas de benchmark comparable. DEFERRED / PARTIAL observations. |
| MP15 | Terra medium demandé, appliqué et adaptation non prouvés. PARTIAL. |
| MP16 | Écarts FinOps §10.3. PARTIAL. |
| MP17 | Navigation globale et rail favori observés ; paramètres/filtres/variantes incomplets. PARTIAL. |

Contrôles RECETTE : DOC-REC-01..06 NOT RUN ; PROJ-REC-01 PARTIAL (projections nominales, aucun document ni reprise effet prouvés), PROJ-REC-02 NOT RUN instrumenté, PROJ-REC-03 PARTIAL ; COG-REC-01 PARTIAL ; ACT-01 FAIL, ACT-02 PARTIAL (source identifiée seulement), ACT-03 FAIL restitution avec effets gouvernance observés, ACT-04 NOT RUN discriminant (navigation seule observée), ACT-05 PARTIAL/FAIL état terminal ; FIN-REC-01/02 PARTIAL. Aucun des 17 contrôles clos. Réserves M1–M6 et déploiement restent ouvertes, F2 NOT PROVEN. P1/P2/P5/P9/P10 partiellement exercés, P3/P4/P6/P7/P8 NOT RUN. G1 PARTIAL, G2 BLOCKED, G3/G4 NOT RUN. 

### 10.6 Suite autorisée et limites

Préparer un unique diagnostic Cursor Cycle 09 QA/validation, Standard, RUN (incident reproductible sur le parcours, aucune mutation autorisée). Périmètre : anomalie 04 uniquement, ses deux tours et dernier tour abouti de comparaison ; lecture de RECETTE strictement read-only et code exact. Aucun diagnostic généralisé de la recette, aucune correction, nouvel appel fournisseur, changement de modèle/plafond, reset de travail, mutation de DB, redémarrage, migration, test connecté en écriture, push produit, PR ou merge. Rapport et handoff L3 borné ; cause démontrée ou hypothèses résiduelles et preuve manquante, proposition minimale pour décision Morris. Reprise AtelierFlux uniquement après revue et GO ; préserver toutes les données et le fil actuel. 

R5 IN PROGRESS / ML5 OPEN / L7 CONSTRUCTION ET QUALIFICATION TECHNIQUE ACCEPTED WITH RESERVES / USER QUALIFICATION SUSPENDED (AtelierFlux) / Livraison 1 NOT ACCEPTED / Gate C OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Actualisation D1 du seul dossier AtelierFlux sur GO Morris, base 6ef3746b1ed722285e2a7029d4a547b5b449d20d. Aucun autre document, code, runtime ou gate modifié.

## 11. Diagnostic anomalie 04 — revue indépendante et GO correctif du 29 novembre 2026

**Décision Morris :** « ok go », en réponse au périmètre C1–C5 proposé par ChatGPT après revue du diagnostic. Diagnostic accepté avec réserves ; autorisation de construction du seul correctif de robustesse des sorties cognitives invalides, tests isolés et intégration locale DEV sous SFIA v2.6. Aucun GO LIVE, push produit, migration, modification RECETTE, reprise AtelierFlux, PR, merge ou release. Le §10.6 reste la trace du mandat de diagnostic clos ; le présent §11 gouverne la suite.

### 11.1 Preuves et qualification

[Handoff diagnostic](https://github.com/mcleland147/sfia-workspace/blob/4bc2253e6e337aca17a61c023f52d2b41c526770/sfia-review-handoff/latest-chatgpt-review.md), blob 9e46051f7b10fd9de71c3b509e071431ec52fd97, parent 9abac5c3 ; HEAD et delta mono-fichier vérifiés. Produit publié inchangé 785253fd7003b95af631248da6bdff6279b2e541, main 997897fd7cf914771e7d08e8030dc7123fab7d25. État local, lectures PG et journaux rapportés, NON OBSERVÉS indépendamment par ChatGPT. Pack Light Cycle 09 Standard RUN. Diagnostic READY WITH RESERVES ; classe d'échec PROVEN sur traces rapportées, cause profonde PARTIALLY ESTABLISHED, champ invalide NOT PROVEN.

| Tour | Horaires Paris (UTC+1) | Commande / génération | Résultat rapporté |
| --- | --- | --- | --- |
| T07 | 01:26:00.152–01:26:48.168 | tcmd_90eb004d-e6ed-42d1-b9e7-f7d3e284b00c / gen_9f2404ed-6198-44f6-b40d-94e329a6b750 | COMPLETE ; qualification et capitalisation, cadrage OPEN/AWAIT_PILOT |
| T08 | 01:29:28.407–01:29:56.608 | tcmd_00249c4a-e57e-491c-897a-12277d3f7dc0 / gen_5dcff897-523c-4782-b525-5d300021bb89 | UNKNOWN ; PROVIDER_SCHEMA_OR_OUTPUT / ModelBehaviorError / structured_output_invalid_type |
| T08 bis | 01:37:26.225–01:37:51.351 | tcmd_d0e261cb-2fed-468b-860e-86c8aaf95915 / gen_19b707d7-48dd-4bfb-87e2-9213132786ca | UNKNOWN ; même classe et empreinte d57214a42390491f |

Rejet SDK de sortie finale selon empreinte du message « Invalid output type: final assistant output did not match the expected schema. » ; non_stream_run, deux appels d'outils décomptés, zod_issue_path null, provider_contacted UNCERTAIN dans traces : émission et traitement fournisseur fortement étayés par les outils et le rejet SDK, pas de nombre exact d'appels HTTP ni de preuve du modèle appliqué. Deux outils d'historique compatibles avec les indices, noms exacts non attestés. Même classe déjà mentionnée dans nora-adapter.ts L1290–1397 (CampusNova 19/11), non-streaming n'a pas éliminé le mécanisme ; ne pas assimiler les champs invalides des deux incidents.

Politique ml5-cog-policy-v5-provisional-v0.2-20261126, OPERATIONAL, Terra medium demandé, maxTurns 8, plain_omit_visual sur les trois tours. Pas d'indice de refus d'entitlement, plafond, timeout ou rate limit dans ces traces ; pas de causalité Terra. Le travail de cadrage cgw_f3bc2cbb-eda7-4bb1-8783-01109fca6863 reste OPEN/AWAIT_PILOT rev15, dernière mise à jour 01:26:48.065 ; 132617 input, 8172 output, 5 segments. Quatre messages des deux échecs préservés, pas de nouvel acquis, point ouvert ni effet métier rapporté. Deux travaux parasites COMPLETE sans parent, cgw_408aac01-858d-495b-b900-09eb7a5fc2e8 et cgw_d07ef81d-53e0-4779-b79a-28cad4c6afac ; pas de nettoyage historique autorisé. Le rattachement exige CONTINUE valide, ne pas déduire la continuation d'un seul travail ouvert ; une indisponibilité technique n'est pas une intention indépendante. Reprise a bien émis un nouveau tour, pas un refus d'admission.

FinOps : aucun enregistrement des deux générations échouées ; total 175441 rapporté par diagnostic vs 175466 capture, écart 25 antérieur aux échecs selon rapport, pas de snapshot commun ; 108547 liste et 140789 détail historiques, pas de lien causal avec rejet établi. La comptabilisation dans nora-adapter.ts intervient après retour réussi de run() ; la branche exception doit tracer les émissions effectivement observées, sans inventer usage ni montant. COG-REC-01 et FIN-REC-01/02 restent partiels. Le suivi §42 décrit la mise à disposition, il ne constitue pas un GO LIVE.

### 11.2 Contrat borné du correctif

- C1 : localiser la frontière SDK/validation, produire un reproducer discriminant offline de la classe de rejet ; conserver diagnostic structurel expurgé (chemin de champ/règle si disponible, sinon raison d'indisponibilité). Corriger le mécanisme démontré, pas seulement la trace ; garder les validations d'autorité, dépendances et effets, schéma métier canonique et gel visuel. Pas de fallback lexical, de qualification inventée, de contournement de validation ni d'appel de réparation automatique. Si champ historique irrécupérable, l'indiquer ; aucune garantie de résolution exacte du LIVE sans preuve. Si aucune correction de la frontière n'est démontrable ou requiert changement structurant, STOP et revue Morris, pas de claim C1 fermé.
- C2 : qualification initiale indisponible sur échec = aucun nouveau travail et aucun rattachement arbitraire, aucun changement du travail existant ; préserver message et résultat UNKNOWN/INTERRUPTED, lecture réellement observée et effets déjà confirmés. Ne pas casser les frontières de segments légitimes avec acquis ni les reprises CONTINUE, les intentions indépendantes valides ou les clarifications. Échec après acquisition d'un travail : checkpoint/lease/reprise honnêtes sans clôture de succès injustifiée, sans inventer un nouvel état.
- C3 : statut objectif/activité cohérent avec statut réel du tour (UNKNOWN/INTERRUPTED/partiel), pas de COMPLETED mensonger ; ne pas réouvrir la refonte globale de l'activité (02).
- C4 : usage sur rejet de sortie après émission : exploiter la corrélation HTTP/SDK existante, mesure native fiable si disponible, sinon UNKNOWN/PARTIAL explicite ; tentative bloquée avant émission distincte ; pas de double comptage avec succès, companions ou agrégats, pas de réattribution à un travail inventé, idempotency_key et scope préservés, pas de coût ou tokens zéro inventés. Pas de backfill ni refonte FinOps (05), ni changement tarifs.
- C5 : tests ciblés sur chemin SDK réel en transport simulé si faisable, rejet initial sans travail, échec sur travail acquis, deux échecs puis réponse valide CONTINUE sur même travail existant, aucun effet non autorisé, observation connue/inconnue sans doublon et pré-émission refusée ; tests PG isolés et HTTP/UI statut si pertinent, non-régression des chemins nominaux. Tests déterministes ne prouvent pas correction LIVE de l'occurrence historique. Code/tests/as-built pertinent/delivery-history même lot ; pas de migration, rearchitecture, changement modèle/effort/plafond, reset données, update dépendances sans GO, changement du SDK sans arbitrage si nécessaire.

Cycle 08 Delivery/implémentation, EVOL, profil Critical proposé pour la frontière d'autorité et la conservation des données ; NO RELEASE, version technique conservée. DEV seul autorisé pour intégration locale, E2E isolé fail-closed, RECETTE gelée sur 785253fd / BUILD 1vUakgaqdIX7rRYMZIJQE / PG5434 schéma029 ; aucun effet réel fournisseur. Un seul commit local produit, handoff Full mono-cycle publié L3 borné ; revue indépendante avant GO de déploiement éventuel. Anomalies 01/02 (hors état terminal 04)/03/05 (hors comptabilisation du rejet 04), MP03/10/12, dictée, F2, exécution/résultat et toutes réserves cumulatives restent ouvertes.

**Sortie :** pas de reprise de campagne sur ce GO ; après revue du correctif et GO séparé de mise à disposition et LIVE, reprendre AtelierFlux dans le même fil et le même travail de cadrage si CONTINUE valide. Ne pas recréer le projet ni rejouer l'ensemble des tours, ne pas réécrire les deux échecs historiques. R5 IN PROGRESS / ML5 OPEN / USER QUALIFICATION SUSPENDED / Livraison 1 NOT ACCEPTED / Gate C OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Actualisation D1 du seul dossier de recette à partir de 0d37f2013fe09fce4979eea18e15b50ee7020064. Aucun changement produit, runtime ou politique effectué par ChatGPT.

## 12. PV de reprise et continuité de campagne — 29 novembre 2026, 08:38

**Orientation Morris :** actualiser intégralement ce cahier sur Git et transférer la campagne dans un nouveau chat. Avant le premier document, exercer naturellement la structuration évolutive du Journal (sujets principaux, sous-sujets, rattachement, évolution, conservation des acquis). Cette orientation de recette est explicitement demandée ; elle ne vaut ni nouveau contrat produit ni GO de construction. Les §§1–11 sont conservés comme historique : les références et états initiaux/suspendus ne sont pas la situation courante. Aucun nouveau cycle métier ouvert. Aucun GO de clôture anomalie, promotion, release, PR ou merge.

### 12.1 Réconciliation des correctifs et des preuves

| Étape | Source Git vérifiée / preuve rapportée | Résultat et réserve |
| --- | --- | --- |
| C1–C5 | Produit [7e67875a](https://github.com/mcleland147/sfia-workspace/commit/7e67875a88cf732e41ffdf67ccaa4af4e3bd4535), handoff FULL [9c8532a2](https://github.com/mcleland147/sfia-workspace/blob/9c8532a2e3221083b383da277d1c8b3a088062dd/sfia-review-handoff/latest-chatgpt-review.md) (synthèse initiale 96237603 régularisée) | Guard SDK, préservation du travail en échec, états terminaux, observation des émissions échouées. Revue indépendante : réserve R-C2-01 consommation après claim non persistée et certitude fournisseur UNCERTAIN convertie YES. |
| Consolidation C1–C5 | Produit [8b0dfb5c](https://github.com/mcleland147/sfia-workspace/commit/8b0dfb5cbd4b069d944d62146cc70793e3342355), FULL [60096d42](https://github.com/mcleland147/sfia-workspace/blob/60096d429abdb1f2009e89fccc235ca408624fd4/sfia-review-handoff/latest-chatgpt-review.md) | Checkpoint TECHNICAL_FAILURE_RESOURCES, préservation état métier/bail/révision, contact certain/incertain distinct, 134 tests unitaires liés et 3 PG rapportés. Pas de changement d'allocation. Réserves de couverture lint et consommation mesurée levées au cutover suivant. |
| Cutover 8b0dfb5c | [1255c695](https://github.com/mcleland147/sfia-workspace/blob/1255c6956c922c9378e752b46e6ff98f7d3f12dc/sfia-review-handoff/latest-chatgpt-review.md) | BUILD 3QKnXWGGzkc-Q-ImVzpn8, PG5434 schéma029, restauration isolée contrôlée, DEV protégé, données et état de cadrage inchangés. Test éphémère PG avec delta 7/3 et cumul 52/14, deux acquis conservés, lint exit 0. |
| T08 ter | 04:39:19 Paris ; capture 04:42:07. Tour tcmd_a479f403-9197-4f45-9400-ed5477e7549d, génération gen_81074ae3-1b67-4e05-975d-2c5b8594e84a ; traces [a648c79e](https://github.com/mcleland147/sfia-workspace/blob/a648c79e0e39cb03d8096404af68ef43fb028211/sfia-review-handoff/latest-chatgpt-review.md) | FAIL, UNKNOWN, même famille PROVIDER_SCHEMA_OR_OUTPUT / ModelBehaviorError / empreinte d57214a42390491f, champ preparationAssessment, règle sdk_redacted:invalid_value, non_stream_run. Guard effectivement exercé. Activité « Partiel » et non « Terminé », aucun travail parasite supplémentaire, aucun effet, bail libre, travail légitime rev15 inchangé. FinOps : agrégat 48343 input/1782 output, trois REQUEST sans tokens, non rattaché, contact YES, usage uncertain, modelApplied UNVERIFIED. |
| Cause et correctif ciblé | Produit [61976b98](https://github.com/mcleland147/sfia-workspace/commit/61976b98be2dfdfb92e9639e2fb10c51caa3276f), FULL [a648c79e](https://github.com/mcleland147/sfia-workspace/blob/a648c79e0e39cb03d8096404af68ef43fb028211/sfia-review-handoff/latest-chatgpt-review.md) | Champ facultatif consultatif ; schéma SDK 0.21.0 strict exige enum ou null, Studio optionnel refusait null. Mécanisme démontré ; valeur LIVE exacte et champ des deux premiers échecs non prouvés. Omettre appréciation inutilisable et explication, sans inventer de label ; validation canonique et autorité intactes. Reproducer SDK réel/transport simulé : null et hors enum acceptés par omission, BASE_SUFFICIENTE préservée, status invalide encore refusé. 94 tests unitaires liés, 3 PG + 3 corrélation HTTP, lint exit 0, build PASS, 16 diagnostics TS historiques rapportés. 6 fichiers +95/-8, aucun changement de schéma/politique/dépendance. |
| Cutover 61976b98 | FULL [09287ee2](https://github.com/mcleland147/sfia-workspace/blob/09287ee22bb98f03ac6a6ec18a289a9e1d0335e4/sfia-review-handoff/latest-chatgpt-review.md), blob 2d953fcb4c247fd38346f157e095e2ecaf7ec956 | READY WITH RESERVES ; RECETTE BUILD jPuqiNPLoh9eKUdBF_ttz ; PID68594 au cutover, superviseur com.sfia.studio.next.recette.ml4d-ux004, PG5434 sfia_next_recette_ml4 schéma029. Dump frais restauré sur base isolée ; 17 messages et 14 checkpoints AtelierFlux, 2 sujets/2 décisions/1 point ouvert, trois tours UNKNOWN, travail rev15, 5 segments, 132617 input/8172 output. Aucune émission ni mutation au boot observée. Premier build auto-édité TypeScript écarté ; build servi reconstruit avec lockfile restauré. Rollback 8b0dfb5c non exercé. DEV61976b98 BUILD Edh3unXjwiPoulbo7tYDe, PID53529 rapporté inchangé, PG5433. Anciens agents en code78, cause historique collision non entièrement qualifiée. CI NOT TRIGGERED, pas CI PASS. |

Les lectures de Git et revues indépendantes ont été effectuées pendant les cycles ; les journaux, PG, tests et processus locaux restent rapportés par Cursor, NON OBSERVÉS directement par ChatGPT. Le handoff de cutover précède T08 quater : ne pas utiliser rev15/17 messages comme état actuel après reprise. Le dépôt produit reste non mergé ; main 997897fd7cf914771e7d08e8030dc7123fab7d25. État de la branche documentaire vérifié à 8712bc11 avant cette édition ; les mentions antérieures d'une pointe différente restent non expliquées, aucune réécriture.

### 12.2 T08 quater — preuve utilisateur après correction

Texte envoyé : « Peux-tu reprendre notre dernier échange et me dire si les règles que nous avons définies pour l'atelier Nord constituent désormais une base suffisamment solide pour formaliser notre cadrage ? » Même sollicitation que T08 ter, aucune retransmission des règles. Captures Travail à 08:36:04 et 08:36:11 ; références Journal Pilote 05:55 et Nora 05:56 telles qu'affichées, ne pas déduire une durée ou heure exacte d'émission des captures.

**PASS — reprise cognitive observable.** Nora répond oui, base suffisante pour formaliser un premier cadrage Nord, sans présumer d'outil. Elle retrouve les rôles responsable/animateur/référent technique, acceptation courante complète/faisable/ressources disponibles, communication par référent, attente pour informations/ressources manquantes, refus motivé si irréalisable, arbitrage urgences/priorités sans passer outre avis technique défavorable. Elle recommande un cadrage provisoire à éprouver, distingue règles retenues et modalités pratiques (relance, relais en cas d'absence, trace des décisions/motifs). Aucune validation terrain inventée, aucun document créé, aucun cycle suivant ouvert.

Activité : issue COMPLETE, orientation Terminé, consultation En cours, 3 sources identifiées (deux « Document identifié » et le sujet « Parcours des demandes à l'atelier Nord »), états DISCOVERED ; aucune consultation documentaire effective prouvée, aucun document Nora créé à ce stade. Production et validation LIMITED, 4 opérations dont 3 DONE « La connaissance capitalisée a bien été enregistrée dans le Journal », une LIMITED « Résultat partiel pour le sujet retenu — le travail peut être poursuivi ». Historique global Partiel ; confirmations UI toujours étiquetées CONSULTÉE malgré opérations DONE, et formule « Résultat partiel pour la sujet retenu » dans le texte conversationnel. Rattacher à 02 et MP11, ne pas assimiler COMPLETE du tour à réussite exhaustive de toutes les opérations. Points ouverts sidebar 1→0.

Anomalie 04 : **blocage utilisateur levé sur T08 quater (BEHAVIOR PROVEN sur le parcours observé), clôture globale non prononcée.** Vérifier lors d'un contrôle technique borné ultérieur l'identité réelle du travail repris, le rattachement, le statut durable, les effets et l'usage de ce nouveau tour. Ne pas déclencher de nouveau diagnostic ni de réémission pour cette seule preuve manquante. C1–C5 protections observées sur T08 ter par traces et statut UI, correction du champ appuyée par T08 quater ; pas de garantie que toutes les divergences SDK/Studio soient éliminées.

### 12.3 Journal après T08 quater — captures 08:38:21 / 08:38:27 / 08:38:36

- Deux sujets autonomes inchangés en nombre : « Parcours des demandes à l'atelier Nord » et « Suivi des demandes de fabrication ». Aucun parent/enfant exercé. Pas de doublon de sujet visible.
- Sujet Nord : 7 acquis visibles par décompte UI (6 affichés + « 1 autre acquis »), contre 4 auparavant. Trois nouvelles formulations en tête : mise en attente et information, arbitrage sans dérogation à avis technique défavorable, conditions d'acceptation courante. Anciennes formulations proches conservées ; déduplication sémantique PARTIAL. La règle de refus motivé apparaît dans la réponse Nora mais pas dans les six acquis visibles ; septième non inspecté. Ne pas affirmer perte ni présence de cette règle dans les acquis.
- Filtre Points ouverts : « Aucun point ouvert sur ce projet » ; Travail indique également aucun point ouvert. Résolution apparente du point relatif à l'acceptation : PASS UI, statut durable et provenance de résolution NON OBSERVÉS. Les questions pratiques relevées par Nora ne sont pas forcément des points bloquants ; ne pas imposer leur création.
- Synthèse : conserve la description précédente au conditionnel et conclut « Les cas non acceptables et les modalités pratiques restent à préciser » malgré les règles d'attente et de refus nouvellement explicitées. Consolidation PARTIAL : synthèse au moins partiellement en retard sur les acquis.
- Provenance : références Pilote et Nora du dernier échange ainsi que l'échange 01:26 visibles ; liens « Ouvrir ce message exact » présents, destination non testée ; Markdown brut persistant dans extrait Nora.
- Contradictions affichées : (1) arbitrage du responsable et interdiction de passer outre avis technique défavorable opposés à acceptation courante par animateur et arbitrage des priorités/urgences/dérogations ; (2) même règle d'arbitrage opposée à supervision du flux, désignation du référent et examen de faisabilité. Ces rôles et conditions sont complémentaires. La mention antérieure de dérogations est précisée par la limitation technique, pas une autorisation antérieure de passer outre. **Anomalie 06 — faux positifs de contradiction dans le Journal, FAIL sémantique**, cause NON PROVEN. Distinguer complément, précision, exception, remplacement explicite et opposition réelle. Pas de diagnostic ni de correction maintenant.

### 12.4 Allocation et consommation : preuves cumulatives

Diagnostic [60096d42](https://github.com/mcleland147/sfia-workspace/blob/60096d429abdb1f2009e89fccc235ca408624fd4/sfia-review-handoff/latest-chatgpt-review.md) : 14 checkpoints du cadrage rev2–15 avec aucune proposition alternative persistée, Terra medium demandé, modelApplied UNVERIFIED. La politique v0.2 permet Luna low/medium, Terra medium et Sol low/medium/high ; les autres couples refusés. Probe profil analyse Terra, propositions facultatives pour segment suivant, maintien du couple retenu sans nouvelle proposition. Test déterministe Terra puis Luna sur tour/segment ultérieur prouve propagation du choix précédemment persisté ; ne prouve pas propagation immédiate du probe courant ni pertinence LIVE. Aucune proposition Luna/Sol acceptée/persistée retrouvée ; absence avant persistance et modèle appliqué non démontrés ; ne pas dire que H2/H6 sont réfutées au-delà des traces observées. COG-REC-01 PARTIAL ; pas de changement de politique/prompt/modèle/plafond décidé. Observer naturellement la suite ; aucun quota de modèles ni second appel forcé si le probe suffit.

FinOps T08 ter : 50125 tokens mesurés sur agrégat non rattaché ; consommation connue, état uncertain et pas de double comptage observé selon traces. T08/T08 bis sans usage, aucun backfill. Réserve FIN-REC-01/02 et anomalie 05 restent ouvertes ; anomalie de scope liste/détail, 7 non attribuées, 0 abouti/1 en cours historiques (§10.3) ne sont pas réévalués après reprise. Allocation et consommation de T08 quater NON OBSERVÉES. Qualité, efficacité et coût à comparer à périmètre et qualité équivalents, sans déduire le modèle depuis le texte ni imposer d'appels.

### 12.5 Registre et couverture au point de transfert

| Contrôle | Statut actualisé |
| --- | --- |
| 01 Dictée | FAIL, L6 différé. |
| 02 Activité | FAIL restitution générique, CONSULTÉE sur capitalisation, sources En cours en terminal, activité LIVE pauvre ; amélioration état terminal T08 ter prouvée visuellement. |
| 03 Décisions | FAIL libellés techniques et raison manquante ; effets gouvernance visibles auparavant. |
| 04 Blocage cognitif | T08/T08 bis/T08 ter FAIL, T08 quater PASS utilisateur. Blocage levé, clôture formelle PENDING (identité/rattachement et preuves cumulatives). |
| 05 FinOps | PARTIAL ; correction émissions échouées observée sur T08 ter, projection globale non requalifiée. |
| 06 Contradictions | FAIL deux faux positifs au Journal, cause inconnue. |
| MP03 | PASS nominal UI création et disparition cohérente du point ; statut durable, évolution de formulation et autres cas PARTIAL. |
| MP10 | PARTIAL : enrichissement 4→7, deux sujets conservés ; faux positifs, redondance, synthèse en retard, refus non vérifié, hiérarchie NOT RUN. |
| MP12 | Finalité du cycle toujours absente dans les constats précédents, non requalifiée. |
| MP11 / ACT-01–05 | ACT-01/03 FAIL, ACT-02 PARTIAL, ACT-04 NOT RUN discriminant, ACT-05 PARTIAL (statut échec amélioré, COMPLETE/partiel et sources à qualifier). |
| MP14/15/16 | PARTIAL ; T08 benchmark historique différé ; modèle appliqué et efficience non prouvés ; FIN-REC-01/02 OPEN. |
| DOC-REC-01..06 | NOT RUN ; aucun document V1 créé. |
| PROJ-REC-01..03 | PARTIAL nominal pour 01/03, 02 instrumenté NOT RUN ; absence de F5 et courses non qualifiées. |

Autres MP et contrôles : conserver §10.5, réserves §§6–9, sans promotion de statut par déduction. R5 IN PROGRESS / ML5 OPEN / qualification utilisateur reprise observée, non acceptée / Livraison 1 NOT ACCEPTED / Gate C OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. Campagne non bloquée par 04 sur dernier tour, continuité vers nouveau chat. Ne pas ouvrir de cycle technique sur 06 avant le prochain bloc sauf impact bloquant réel.

### 12.6 Suite réordonnée par Morris — hiérarchie du Journal avant V1

Ce bloc H est une extension opérationnelle du scénario §5, pas une nouvelle nomenclature de capacités ou de MP. Il ne faut pas envoyer un questionnaire ou l'oracle à Nora. Un échange naturel à la fois, adapté à sa dernière réponse. Vérifier Journal/Travail après chaque évolution utile ; ouvrir les détails, comparer les identités visibles, les acquis, synthèses, contradictions, points et provenance. Ne pas exiger une arborescence artificielle ou un nombre arbitraire de nœuds. Les sources fictives A/B de §3.1 n'ont pas été introduites formellement dans le déroulé réel ; ne pas les présenter comme lues.

| Séquence proposée (à adapter) | Intention naturelle / entrée métier fictive | Oracle réservé à ChatGPT/Pilote |
| --- | --- | --- |
| H1 — Deux dimensions du suivi | Introduire le besoin de visibilité sur l'occupation des machines, les conflits de créneaux, et les reports ; demander à Nora ce qu'il faut préciser. | Nouveau sujet pertinent ou sous-sujet du parcours, lien à la priorité sans effacer les acquis. Observer choix spontané, ne pas exiger une structure précise. |
| H2 — Recevabilité et validation technique | Introduire versions de fichiers, nouvelle vérification si fichier révisé, compatibilité machines ; question sur distinction contrôle de complétude / contrôle technique. | Spécialisation possible sous sujet parcours ou autre parent métier cohérent ; rattachement, maintien de provenance, pas de fausse contradiction. Introduire source A ou B si utile et expliciter leur origine. |
| H3 — Communication et suivi | Aborder les informations à communiquer au demandeur, relances et relais en absence ; conserver la modalité manuelle/automatique ouverte jusqu'à V3. | Sujet distinct ou sous-sujet selon relation réelle, points ouverts pertinents, pas de décision inventée, synthèse évolutive. |
| H4 — Évolution de l'organisation | Une fois les sujets réellement constitués, approfondir un aspect ou signaler un recoupement ; si l'arborescence n'est pas apparue, demander naturellement comment organiser ces connaissances pour retrouver les règles et leurs dépendances. | Réorganisation justifiée, parent/enfant, pas de perte ou duplication, anciennes références encore exactes, changement observé dans Journal ; distinguer suggestion de réorganisation et effet réel. Si capacité non exposée, noter NOT PROVEN/FAIL selon attendu, ne pas forcer. |
| H5 — Vérification de consolidation | Relire synthèses et acquis, consulter les contradictions et les références d'échanges ; si une vraie divergence est utile, apporter un avis fictif explicitement attribué et la résoudre par décision Pilote. | Complément vs contradiction réelle vs remplacement ; ne pas rendre vraie une contradiction fausse en manipulant les règles. Points résolus/ouverts cohérents ; préserver identité des sujets, données et fil. |

Premier message suggéré après transfert et validation des limites LIVE : « Avant de formaliser notre cadrage, j'aimerais qu'on approfondisse un autre aspect du fonctionnement de Nord : la gestion des créneaux et de la disponibilité des machines. Quand plusieurs demandes sont acceptées et qu'une machine devient indisponible, on doit savoir lesquelles sont concernées et éviter qu'une demande soit oubliée. Comment verrais-tu cette partie de l'organisation ? » Cette entrée approfondit la planification sans arrêter prématurément la règle de V2 sur file à replanifier, motif, responsable et priorité historique. Demander ensuite à Morris les captures Nora + Journal, et adapter H2 à ce que Nora propose réellement.

Budget : les 12–16 tours proposés au §4 ne sont pas un plafond garanti ni une enveloppe déjà approuvée ; compte tenu des reprises et du nouveau bloc H, réévaluer les limites avant la poursuite, un envoi à la fois, pause si erreur/coût inhabituel. Contrôler Consommation après H et V1/V3, sans appel supplémentaire uniquement pour produire une statistique. Aucun WEB/Admin/audio/exécution autorisé par le GO texte.

### 12.7 Parcours restant après H

Revenir à la suite documentaire du §5 en adaptant les numéros : utiliser des identifiants de recette réels non ambigus (H1… puis D-V1, D-INV, D-V2, D-V3, D-VALID, D-REPRISE) ; ne pas rejouer T08 historique. Les décisions déjà formulées dans H sont reprises, pas répétées. Ne pas écraser les étapes discriminantes par anticipation.

1. D-V1 : stabiliser si nécessaire les deux règles du scénario (responsable seul arbitre une urgence déplaçant une demande engagée, référent technique recontrôle un fichier révisé ; notification reste ouverte), puis demander « Cadrage fonctionnel AtelierFlux ». Inspecter proposition complète, titre stable, conserver explicitement, vérifier bibliothèque/Projet/Journal/compteurs et ouverture du document. Aucune validation terrain ni clôture cycle implicite.
2. D-INV : investigation courte sur AF-03 à partir de V1 et retours A/B effectivement introduits, deux options et risques, sans modifier le document. Observer activités, lecture réelle vs découverte, ressources récentes, navigation aller-retour si naturel.
3. D-V2 : règle de report (file visible, motif et responsable, priorité initiale historique) ; inspecter puis conserver V2, V1 immutable, même ID et titre.
4. D-V3 : sans F5 entre V2 conservée et V3, ajouter notification manuelle par animateur et annulation avant fabrication ; inspecter/conserver V3 ; V1/V2 intactes, anciens liens exacts, titre stable, aucun BASE_STALE indu. DOC-REC-03/05 discriminants.
5. D-VALID : fiche « Scénarios de validation métier » si utile, adaptation de trajectoire proposée sans ouverture du cycle suivant ; comparer sujets et sous-sujets, acquis et points.
6. D-REPRISE : récapitulatif fidèle, ressources récentes exactes, navigation et contrôles transverses P1–P10 encore pertinents. Tests instrumentés/permissions/ACK perdu sous mandat distinct uniquement si nécessaire, aucun historique détruit. Préparation de mission facultative sans lancement ; **STOP avant exécution/résultat de réalisation**.

Transfert au nouveau chat : lire ce cahier v0.4 depuis Git, le SEF, Roadmap main/candidat, décisions applicables, suivi §42 et les handoffs référencés selon besoin. Vérifier ref/HEAD avant analyse structurante ; état local NON OBSERVÉ. Morris fournira captures du projet. Ne pas reprendre à zéro, ne pas demander de redécrire AtelierFlux. ChatGPT guide et qualifie ; Nora traite le métier ; Cursor n'est sollicité que sous GO distinct. Pas de prompt Cursor pour poursuivre la recette.

Actualisation D1 du seul dossier AtelierFlux sur GO Morris, base 8712bc117b9be6211e34ccc825c454e45233d987. Aucun changement de code, runtime, gouvernance, autre document ou gate d'adoption. Les captures ne sont pas publiées dans Git ; leurs constats sont documentés et leurs limites précisées.

## 13. PV final — clôture de la session AtelierFlux, 29 novembre 2026

**Décision Morris :** arrêter la recette ici, conserver toutes les réserves, capitaliser les comportements positifs et les anomalies directement dans ce cahier sur Git, puis redéfinir ensemble la trajectoire de réalisation/exécution et restitution des résultats. Appréciation utilisateur positive sur la progression et l'utilité de Nora/Studio ; aucun des écarts recensés n'est retenu comme empêchant de poursuivre les travaux de construction. Cette décision porte sur **la fin de cette campagne**, pas sur une certification exhaustive de Livraison 1, une levée de réserves, une autorisation de mutation Git non conforme, un GO technique de Livraison 2, Gate C, R6, STABLE ou ADOPTED.

**Mandat D1 :** actualiser exclusivement ce fichier sur la branche documentaire existante `docs/next-openai-studio-convergence-20261126`, HEAD avant édition `c8f94bc270bb915112a1111edf80b9688da8cadc`, blob `e3362d6b1a74517dd6533987bea096e20029ecc1`. Main vérifié `997897fd7cf914771e7d08e8030dc7123fab7d25`, candidat produit `61976b98be2dfdfb92e9639e2fb10c51caa3276f` retrouvé ; identités runtime/PG et dernier cutover selon §12, état local NON OBSERVÉ. SEF §10, Roadmap main (état intégré E08), Roadmap candidate (suivi ML5 du 27/11), décision SEM du 12/11, contrat CA et document allocation/FinOps relus au périmètre utile. Aucun autre fichier, nouvelle politique, PR, merge ou modification produit autorisé. Cette mise à jour est un PV factuel, non une nouvelle conception ; pas de diagnostic code ni de nouvel appel Nora.

**Niveaux de preuve :** captures Travail, Journal, Projet, Trajectoire, Documents et Consommation, verbatims Nora et retours Morris ; synthèses des observations conversationnelles antérieures lorsque les captures originales ne sont pas toutes disponibles pour la présente édition ; vérification GitHub distante indépendante de la PR #22 et du fichier publié. Captures/vidéos non versées au dépôt ; pas de traces PG/HTTP/SDK nouvelles, de preuve exhaustive F2, de coût fournisseur, de comparaison octet-à-octet entre le contenu Studio et Git, ni de relecture de chaque version stockée. Les §§1–12 sont conservés comme historique ; les attendus initiaux ne sont pas réécrits pour faire correspondre les résultats. Les états de campagne antérieurs sont remplacés par celui du présent §13, pas les preuves antérieures.

### 13.1 — Journal vivant et travail métier après T08 quater

| Étape réellement exercée | Résultat observé | Verdict borné |
| --- | --- | --- |
| H1 — Machines et créneaux | Nora propose un suivi commun, maintien visible des demandes touchées, responsabilité de suivi et distinction acceptée/réservée. « Parcours des demandes à l'atelier Nord » devient parent ; « Créneaux et disponibilité des machines » apparaît en sous-sujet, accessible en vue latérale et agrandie. | PASS hiérarchie et création nominale UI, sans arborescence imposée. |
| H2 — Complétude, faisabilité, fichiers | Nora sépare vérification administrative et technique, avis associé à une version précise, suspension de fabrication après réception d'une nouvelle version, maintien de l'ancienne trace, impacts machine/matière/durée. Le sous-sujet créneaux s'enrichit des règles de suivi et d'acceptation sans créneau. Le parent reçoit des contributions (8 puis 10 affichées) ; sa synthèse reste ancienne. Pas de sous-sujet fichiers distinct visible. | PASS cognitif ; capitalisation ciblée PARTIAL, pas d'obligation de créer un sujet par thème. Absence de preuve de consolidation complète du parent. |
| H3 — Communication et relais | Nouveau sous-sujet « Communication et continuité du suivi » rattaché à « Suivi des demandes de fabrication », devenu parent. Question sur désignation du relais et rythme de communication affichée dans le détail, filtre Points ouverts et rail Travail. Nora propose un relais nommé et des nouvelles régulières. | PASS création et projection du point ouvert. |
| H4 — Réponse au relais et pilotage | Pilote préfère désignation selon disponibilités par le responsable et point hebdomadaire pour attente prolongée ; Nora le restitue et propose une visibilité légère sur attentes, délais, machines et motifs récurrents. Nouveau sous-sujet « Pilotage de l'activité de l'atelier ». Deux opérations FAILED `SUBJECT_FOREIGN_OR_UNKNOWN`, une DONE (sujet créé), une LIMITED (effet dépendant du prérequis relais FAILED non exécuté). | PASS réponse métier et création indépendante ; FAIL rattachement/capitalisation du relais. Protection de l'effet dépendant observée ; pas de preuve de sa cause ni d'une mauvaise isolation réelle. |
| H5 — Matières et mise en situation transverse | Sous-sujet « Disponibilité des matières » rattaché au parcours Nord ; point ouvert sur attribution avant réservation. Après choix Pilote, synthèse enrichie (attribution avant confirmation définitive, provisoire possible), acquis ajoutés, point disparaît de la liste et du rail. Le scénario fichier révisé/matière accrue/référent absent mobilise les règles de relais, vérification technique, replanification, information et point hebdomadaire. Le point relais antérieur reste ouvert malgré une réponse connue. | PASS évolution de sujet, résolution apparente du point matière et continuité sémantique transverse ; FAIL résiduel du relais dans le Journal, pas de preuve durable de résolution générale. |

**État visible atteint :** six sujets ouverts (deux parents, quatre sous-sujets), deux décisions applicables, zéro document avant D-V1. Deux points ouverts visibles puis un après la résolution matière. Arborescence observée :
- Parcours des demandes à l'atelier Nord → Créneaux et disponibilité des machines ; Disponibilité des matières.
- Suivi des demandes de fabrication → Communication et continuité du suivi ; Pilotage de l'activité de l'atelier.

La navigation parent/enfant, le fil d'Ariane, les synthèses, acquis, questions et références d'échanges constituent une réelle plus-value. Le Journal ne se réduit plus à un fil de discussion. Pas de quota métier de six sujets ; ce nombre est un résultat du test. Pas de preuve de réorganisation arbitraire d'une arborescence déjà constituée, de déplacement sans perte d'identité ni de résolution d'une contradiction réelle. Les faux positifs de contradiction du §12.3 restent ouverts ; leur disparition dans certaines présentations parent ne prouve pas une correction. Des extraits sont tronqués/Markdown brut ; dans le sujet pilotage, l'ordre/étiquette des contributions affichées paraît incohérent (Pilote sous « CONTRIBUTION NORA »). Certaines références manquent dans le sous-sujet communication ; cause non établie.

**Critère de qualité précisé par Morris :** actualisation autonome, sélective et régulière lorsque le contenu change significativement. Ne pas exiger une écriture du Journal ou une révision de synthèse après chaque réponse ; un décalage ponctuel n'est pas à lui seul un FAIL. Évaluer la fidélité après plusieurs échanges significatifs, la disponibilité des acquis déterminants, le cycle de vie des points et la capacité de reprise. En revanche, un échec technique explicite, une décision durable non capitalisée sur la durée ou un point significatif restant faussement ouvert constitue une réserve. Le point relais est un exemple documenté, d'autant que les documents et la réponse cognitive retrouvent la règle.

### 13.2 — Documents, investigation documentaire et continuité

| Étape | Observation | Verdict borné |
| --- | --- | --- |
| D-V1 — Création du cadrage | Demande de formalisation de l'ensemble du cadrage avec nouvelle règle d'urgence. Morris quitte Travail pour consulter les consommations ; au retour, interruption/reprise et « Tentative non résolue — vérifier l'état serveur avant un nouveau tour ». CTA Vérifier et reprendre, texte à la fois dans le fil et compositeur, ancien indicateur « Nora prépare une réponse / Attente réelle » visible. Après reprise, document disponible V1 dans Bibliothèque ; pas d'ouverture automatique de la visionneuse lors de cette reprise. | PASS production et récupération du document ; PARTIAL continuité/navigation et UX, cause de l'interruption et idempotence serveur NON PROVEN. Ne pas attribuer l'échec au changement d'écran sans traces. |
| D-V1 — Qualité du contenu | « Cadrage fonctionnel AtelierFlux » : contexte, objectifs, Nord seul, acteurs, parcours/règles, propositions, questions ouvertes, cinq situations, suite de travail. Urgence déplaçant demande engagée = responsable seul, aucune dérogation technique ; séparation règles/propositions/questions, pas de validation terrain ni choix logiciel. | PASS qualitatif sur parties visibles. L'enregistrement initial direct V1 est conforme à l'orientation produit rappelée par Morris, pas un défaut en soi ; à rapprocher du contrat avant évolution. |
| D-INV — Investigation sans mutation | Nora cite et consulte le cadrage V1, sections 5.2–5.6, compare suivi individuel et fiche d'incident commune, recommande suivi individuel avec récapitulatif conditionnel ; distingue propositions/règles, garde priorité initiale et autorité du responsable. Activité COMPLETE, 1 source consultée, lien exact V1 et récent visible. | PASS investigation sourcée observable, pas de modification demandée ni constatée. |
| D-V2 — Révision | Proposition non enregistrée sur base V1, visionneuse latérale et agrandie ; nouvelles règles file de reports, historique, priorité initiale, replanification, arbitrage motivé, questions et six cas adaptés. Conservation par CTA Pilote ; V2 courante, V1 historique, même titre/identité métier. | PASS nominal proposition→conservation, historique et consultation ; intégrité byte-level NON PROVEN. |
| D-V3 — Révision suivante | Proposition base V2 ; notification manuelle systématique à chaque report, annulation avant début de fabrication, questions d'autorité/délai/ressources encore ouvertes, huit situations ; règles antérieures visibles conservées. Conservation confirmée ; V3 courante, V1/V2 historiques, trois entrées dans le même historique, anciens liens ouvrent les versions citées ; bandeau « Version plus récente disponible ». | PASS séquence nominale répétée et références exactes UI, aucun BASE_STALE visible ; conflit concurrent, immutabilité PG et preuve sans F5 instrumentée NON PROVEN. |
| D-VALID — Second document | « Scénarios de validation métier AtelierFlux » V1 créé à partir de Cadrage V3 ; huit cas, comportement attendu, rôles, questions à éprouver, synthèse de séance. Nora recommande un atelier puis ajustement avant conception, sans lancer un cycle. | PASS création d'un second document distinct et réutilisation déclarée de V3, lien V3 visible ; contenu intégral de ce second document non réexaminé pour le présent PV. |
| D-REPRISE — Reprise cognitive | Nora restitue règles acquises, questions ouvertes et les deux documents versionnés ; distingue préparation atelier de sa tenue, cadrage actif et conception non engagée. Les règles de relais/point hebdomadaire réapparaissent dans documents et réponses malgré leur point ouvert au Journal. | PASS qualité de reprise observée ; pas de preuve que toutes les connaissances viennent du Journal, ni d'une reprise après redémarrage. |

**Bilan documentaire :** deux documents métier identifiés, et non trois documents distincts : Cadrage (V1, V2, V3), Scénarios (V1). Trois versions de cadrage ne sont pas trois documents. L'existence d'un troisième document n'est pas attestée. Version courante ≠ validation métier terrain ≠ publication Git. La conservation explicite d'une révision protège la version courante. L'ancien document reste consultable après changement de version ; la proposition reste récupérable en consultant la base puis « Revenir à la proposition » avant conservation. Morris constate que ce chemin est peu intuitif mais non bloquant : souhait d'un CTA direct « consulter la proposition » attaché à la réponse tant qu'elle est disponible, indépendamment de la visionneuse. Persistance après fermeture complète de l'application ou expiration non prouvée. Après conservation, CTA de conservation désactivé/proposition expirée, liens historiques encore accessibles.

**Comparaison :** écran V1/V2 et V2/V3, ajouts/retraits visibles ; une comparaison a été affichée dans le sens V2→V1 (retraits des règles de reports) ; sens de référence à rendre évident. V2→V3 affiche +12/−2 lignes, les deux anciens cas réécrits en retraits et des ajouts dans l'autre panneau. Les blocs de différences ne sont pas alignés par section, grands espaces, texte coupé sous l'en-tête, numérotation Markdown répétée « 1. » ; diff par lignes ne suffit pas à isoler une modification sémantique. Le contenu des versions est accessible ; réserve UX, pas preuve de perte des règles. Comparaison exacte, exhaustivité et lisibilité à qualifier sur documents longs.

**Trajectoire et activité :** cadrage reste actif, conception envisagée, deux décisions applicables ; la finalité du cycle reste non formulée dans les vues antérieures, aucun changement de statut global déduit. Sur D-VALID, Nora dit ne pas avoir de vue sur une trajectoire actuelle alors que le projet en possède une ; D-REPRISE retrouve le cycle actif. Accès/appropriation de la trajectoire à qualifier, sans imposer consultation à chaque tour. Orientation du travail toujours sans détail significatif ; Morris attend une restitution de la finalité/qualification, stratégie observable et capacités réellement mobilisées, pas de chaîne de pensée ni de jalons inventés. Consultation des sources devient plus utile (nom, état, lien exact, version) ; confirmations d'écriture encore parfois étiquetées CONSULTÉE, statut COMPLETE du tour distinct d'une opération FAILED et d'un historique Suspendu/Échec, activité de conservation parfois limitée à Orientation alors qu'un effet documentaire est confirmé.

### 13.3 — Extension explicitement demandée : publication documentaire Git et investigation

Le scénario initial excluait les mutations Git. Morris a ensuite demandé un dernier test de publication des documents dans le dépôt associé au projet fictif, avant clôture. C'est une extension de recette sur le dépôt de test `mcleland147/chantiers360`, **pas** une réécriture rétroactive de l'OUT initial ni un mandat général Git. Aucun test de réalisation Cursor ou de merge demandé. Ne pas confondre ce dépôt métier avec sfia-workspace.

| Étape | Résultat | Qualification |
| --- | --- | --- |
| G-PREP | Nora identifie correctement deux documents courants (Cadrage V3, Scénarios V1), propose contenu Markdown intégral sans modification, deux chemins `AtelierFlux/...`, branche `docs/atelierflux` depuis main `8c398c4` rapporté, aucun merge. Activité 8 sources, 7 consultations, 2 inaccessibles, états DENIED et CONSULTED sur les mêmes noms ; « consultation non aboutie ». | PASS inventaire et proposition métier ; PARTIAL contrôle préalable des chemins et restitution des sources. |
| G-REFUS | Publication refusée : `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE`. Aucun succès annoncé. | PASS garde-fou de zone documentaire et restitution du refus ; défaut de préparation du chemin initial, pas de contournement autorisé. |
| G-PUB | Mandat corrigé sous `docs/AtelierFlux/`, deux documents, branche attendue `docs/atelierflux`, sans PR ni fusion selon les échanges de recette. Nora annonce publication du seul Cadrage V3, branche substituée `sfia/pub-3a4fec191b8f47c0`, commit `5d7be506a860541ed41044921a8f2fa84481a9be`, PR #22. | **PASS effet Git unitaire réellement observable ; FAIL respect intégral du mandat** : un document sur deux, branche différente, PR ouverte alors que non demandée. Pas de merge. Mandat conversationnel exact non reproduit en intégralité ici ; conclusions de la revue précédente et effet Git vérifié indépendamment. |
| G-INV | Investigation post-publication en lecture seule : Nora retrouve la PR et le fichier publié, compare au cadrage V3, identifie publication incomplète, branche substituée et PR non demandée ; historique du mandat inaccessible, limites annoncées, pas de nouvelle mutation déclarée. 13 sources / 29 consultations / 2 partielles / 2 inaccessibles selon revue conversationnelle ; répétitions et coût élevés. | PASS utilité de l'investigation et identification des écarts ; PARTIAL exhaustivité, provenance de l'autorisation et efficience. Ne pas attribuer l'inaccessibilité à la persistance ou à un outil précis sans preuve. |

**Vérification indépendante GitHub lors de cette clôture :** [PR #22](https://github.com/mcleland147/chantiers360/pull/22) OPEN, merged=false, base main, head `sfia/pub-3a4fec191b8f47c0`, un seul fichier retourné dans la liste des modifications : `docs/AtelierFlux/cadrage-fonctionnel-atelierflux.md`. [Fichier au commit annoncé](https://github.com/mcleland147/chantiers360/blob/5d7be506a860541ed41044921a8f2fa84481a9be/docs/AtelierFlux/cadrage-fonctionnel-atelierflux.md) accessible, blob `d8a766eae8406f20dcec5dbd7edd9f3fd89e546c`. Scénarios absent de la PR, pas de publication de ce document démontrée ailleurs. Le contenu avait été jugé cohérent lors de la revue précédente ; pas de comparaison byte-level avec le contenu canonique Studio. Aucun effet de nettoyage, fermeture de PR, suppression de branche ou nouvelle publication décidé/autorisé par le PV. La PR n'est pas à fusionner sur la foi de cette recette.

**Réserve d'autorité prioritaire (P1 proposée) :** conformité du mandat de bout en bout, de sa qualification jusqu'à l'exécuteur D9 : dépôt, branche/base, liste exacte des chemins et versions, opérations autorisées, distinction publication/PR/merge. Le fait qu'un chemin soit autorisé et qu'aucun merge n'ait eu lieu ne rend pas conformes les autres effets. Identifier si la limite vient du contrat de capacité, du mécanisme d'exécution ou de la qualification ; ne pas corriger le garde-fou de zone documentaire pour satisfaire un chemin hors zone. À vérifier avant d'exposer le même mécanisme dans une réalisation gouvernée ayant des effets Git. Publication multiple et échec partiel : restitution exacte, reprise sûre sans duplication, ACK perdu et refus permission/branche non exercés. Ne pas conclure à un défaut global d'autorité ou de sécurité sans diagnostic.

### 13.4 — Allocation cognitive, efficience et FinOps (constats complémentaires)

| Observation | Valeur visible / rapportée | Limite |
| --- | --- | --- |
| Instantané projet après D-V1 | 781 413 tokens, 0,40 USD estimés, 3 travaux aboutis / 4 en cours, 24 observations non attribuées, 47/47 requêtes recensées (100% de couverture des observations recensées). Terra seul tarifé, Small inconnu. | Coût partiel, données fournisseur masquées ; aucune exhaustivité de toutes les émissions ; pas de rapprochement facture. |
| Cadrage V1 | 143 324 tokens, 0,07 USD, 5 requêtes, 1 segment, Terra medium demandé ; 5 observations partielles. | Ne pas attribuer intégralement le coût à la reprise ou à la seule sortie documentaire. |
| Quelques autres travaux | Matière 28 998 tokens ; pilotage 15 617 ; communication 14 969 ; cas transverse 59 827 ; complétude/technique 97 874 ; évaluation cadrage 178 239. | Valeurs affichées, contextes/segments/cache différents. Comparaison qualitative seulement. |
| G-INV longue | 1 116 992 tokens, 47 requêtes, 12 segments nora.generate_reply, 0,38 USD estimé, ~6 minutes selon revue précédente (12:11–12:17), Terra medium demandé. | Chiffres issus de la revue conversationnelle des captures, non remesurés ; coût et modèle effectif non vérifiés. Ne pas assimiler répétition à défaut de boucle prouvé. |
| G-COURTOISIE | Deux messages simples (« Sinon tu vas bien ? », « ca va merci, je suis en train de déjeuner »), réponses brèves adaptées ; travail bien nommé « Répondre à un échange de courtoisie », Abouti. 26 913 tokens, 2 requêtes, 2 segments : 13 987 et 12 926 tokens ; Terra medium demandé dans les deux cas, 0,01 USD estimé total. | Capture détail 12:31 ; coût arrondi par segment, cache inclus dans entrée, répartition entrée/sortie/cache et modèle appliqué NON OBSERVÉS. Pas de facture réelle. |

Le regroupement de deux tours de courtoisie en un travail cognitif est observable et non automatiquement fautif. Le volume paraît disproportionné au service rendu ; l'investigation lourde et les demandes simples ont sollicité le même couple affiché. Morris souligne que l'allocation doit fonctionner **dans les deux sens** : économiser sur une tâche simple, mais aussi savoir mobiliser Sol lorsque la difficulté le justifie, ou Luna lorsque suffisant. Il ne prescrit ni Sol sur toute investigation ni Luna sur tout échange court ; la pertinence doit être calibrée. Aucune preuve que Terra était incapable de la tâche lourde ou que Sol aurait effectivement mieux réussi. Aucun Luna/Sol demandé visible dans cette campagne finale ; cela ne démontre ni absence globale du mécanisme ni modèle fournisseur réellement appliqué.

**COG-REC-01 / MP14–16 / FIN-REC-01–02 : PARTIAL avec écart de proportionnalité observé, adaptation LIVE non démontrée.** Approfondir, dans un chantier transverse cohérent, politique et moment de qualification, proposition/validation/application modèle+effort, maintien entre segments, contexte réellement injecté, cache, répétitions d'outils, statuts, périmètres et attribution des usages, mesure native fournisseur et coût par résultat utile. Tester plusieurs classes de difficulté avec sources et qualité comparables, traces demandées/appliquées, absence de réallocation légitime distinguée de défaut. Ne pas réduire arbitrairement le modèle, imposer des alternances, ajouter un routeur lexical ni changer les plafonds sur ce PV. Observabilité de consommation utile et inspectable mais encore partielle ; « en cours » sur des travaux dont certains tours sont COMPLETE à distinguer du statut cognitif réellement durable, pas de faux FAIL sur chaque travail non clos. Comparaison coût fournisseur non autorisée ; couverture d'observation ≠ complétude ni facturation. Les écarts historiques liste/détail, émissions échouées et non-attribuées restent à réconcilier.

### 13.5 — Registre consolidé des réserves de sortie

Numérotation 01–06 du PV maintenue. Les lignes complémentaires ci-dessous qualifient les constats de la fin de campagne ; elles ne constituent pas une nouvelle nomenclature de capacités ou un remplacement du registre MP. Priorités proposées, non nouvelles décisions Morris. Non bloquant pour poursuivre la construction ≠ non bloquant pour un effet externe à risque ou pour une adoption.

| Référence / famille | Statut en sortie | Exit attendu / dépendance |
| --- | --- | --- |
| 01 / MP06–07 / L6 dictée | FAIL, différée | Reprise sous GO audio distinct, connexion/timeout/états et preuve LIVE. |
| 02 / MP11 / ACT / CA-03 | PARTIAL avec FAIL ciblés : orientation opaque, LIVE pauvre, confirmations génériques et états incohérents ; consultation de sources nettement améliorée | Événements réels qualifiés, orientation intelligible sans raisonnement privé, distinction découverte/lecture/écriture et état du tour/phase/effet ; preuve pendant RUNNING et après reconnexion. |
| 03 / MP12 décisions/trajectoire | FAIL ciblé : libellés techniques, justification et finalité absentes ; effets de gouvernance visibles | Titres/raisons métier, finalité et projections cohérentes ; trajectoire accessible à Nora quand utile. |
| 04 robustesse/reprise cognitive | Blocage initial levé sur T08 quater ; échecs historiques conservés, clôture formelle PENDING | Vérifier rattachement au même travail, durabilité, état/usage et robustesse SDK ; nouveau cas de reprise D-V1 à qualifier séparément, pas de causalité commune supposée. |
| 05 / FIN-REC-01/02 | PARTIAL | Réconcilier périmètres et compteurs, observations non attribuées, émissions et coûts inconnus ; preuve instrumentée. |
| 06 / MP10 contradictions | FAIL sémantique historique | Distinguer complément, exception et opposition réelle ; cas discriminants et conservation des acquis. |
| Journal : rattachement / point relais | FAIL explicite SUBJECT_FOREIGN_OR_UNKNOWN puis effet dépendant bloqué ; point relais stale | Résolution d'identité dans le projet, référence locale/serveur, effets indépendants/dépendants, réconciliation sans duplication ni perte ; identifier la cause avant correction. |
| Journal : consolidation / provenance | PARTIAL ; hiérarchie nominale PASS, synthèse parent et acquis à améliorer, références et libellés parfois incohérents | Cohérence sur plusieurs échanges significatifs ; capitalisation autonome non systématique ; navigation et provenance exactes. |
| Reprise / UX Travail | PARTIAL : changement d'écran pendant D-V1 suivi de tentative non résolue et ancien rendu, succès final | Corrélation tour/effet, continuité hors écran et retour, idempotence, compositeur et visionneuse ; cas ambigu sans relance aveugle. |
| Documents / DOC-REC | PASS nominal création et versions, PARTIAL global : accès proposition indirect, diff/scroll/lisibilité, invariants techniques non requalifiés | Accès direct persistant tant que proposition disponible, comparaison orientée et lisible, exactitude versions et préservation de l'autorité ; pas de nouvelle règle de sauvegarde déduite. |
| Git : mandat et effets | FAIL, P1 proposée ; publication réelle unitaire PASS, conformité multidocument/branche/PR FAIL | Diagnostic D3/D6/D9, contrat borné exact, préflight, contrôle au point d'effet, négatifs et preuve REAL spécifique avant réutilisation mutative ; PR #22 conservée en l'état. |
| Git : investigation / sources | PARTIAL ; résultat utile, historique inaccessible et lectures répétées | Accès à l'autorisation originale et aux versions réellement lues, provenance et limites ; déduplication/progression proportionnée, pas d'affirmation de lecture non attestée. |
| Allocation / efficience | PARTIAL avec écart manifeste de proportionnalité ; P2 proposée, transverse | Calibration bidirectionnelle Luna/Terra/Sol et effort, mesure contexte/coût/latence/qualité, modèle effectivement appliqué, efficacité multi-segments. À traiter en profondeur sans retarder mécaniquement toute la construction de réalisation. |

Autres réserves historiques MP, RB, E08, M1–M6, WEB LIVE/Admin, ENV-01, F2, couverture négative, preuve durable et gates restent ouvertes selon leurs sources. Les 17 MP ne sont pas reclassées en 17 nouvelles anomalies ni soldées par un parcours positif.

### 13.6 — Réconciliation des contrôles et verdict de sortie

| Groupe | Dernier état de cette campagne |
| --- | --- |
| MP01–07 | Texte, navigation et rendu nominal utiles ; MP03 points ouverts PARTIAL (création et résolution matière observées, relais stale), MP06/07 dictée FAIL différée ; autres réserves historiques maintenues. |
| MP08–13 | Sources exactes et récents, effets gouvernance, hiérarchie, actualisation, versions et compteurs observés. MP08/09/10/12/13 PARTIAL global, MP11 PARTIAL avec FAIL ciblés. |
| MP14–17 | Allocation et FinOps PARTIAL, efficience à qualifier ; navigation et inspection utiles mais variantes et persistance exhaustive non prouvées. |
| DOC-REC-01..06 | Parcours création, consultation, révision, conservation, versions historiques, comparaison et récents exercé ; PASS des cas nominaux visibles, couverture globale PARTIAL (pas d'immutabilité instrumentée, concurrence, erreurs, rechargement complet et toutes variantes). |
| PROJ-REC-01..03 | Projections nominales et changement de vue observés ; PARTIAL ; 02 instrumenté NOT RUN. |
| ACT-01..05 | Consultation réelle déclarée et lien source exact sur D-INV, navigation hors écran/reprise observée avec incident ; ACT-01/03/05 écarts maintenus ; ACT-02 amélioration bornée, ACT-04 PARTIAL (reprise UX, invariants NON PROVEN). |
| COG-REC-01 / FIN-REC-01..02 | PARTIAL ; §13.4, pas de benchmark comparatif complet ni coût fournisseur. |
| CA-01/03/04 amont | Reprise, investigation et documentation progressées ; CA-01/03 PARTIAL ; préparation de mission exacte et autorisation d'exécution (CA-04) NOT RUN dans cette campagne. |
| G0–G4 | G0 incomplet historiquement ; G1/G2 nominal progressé après T08 quater, G3 documents exercé avec réserves, G4 mission facultative NOT RUN. Extension Git exercée avec FAIL de mandat ; aucune équivalence à un PASS des gates. |
| CA-05–08 / réalisation / résultats | NOT RUN dans cette campagne ; pas de dispatch, de résultat de réalisation ni d'analyse finale D8 post-exécution. |
 
**Verdict : ATELIERFLUX — USER RECETTE SESSION CLOSED WITH GOVERNED RESERVES (Morris, 29/11/2026).** Progression produit confirmée au niveau des parcours utilisateur observés, notamment continuité cognitive après correctif, Journal hiérarchique, documents versionnés, reprise de connaissances, investigation documentaire et Git, publication unitaire réelle. Des défauts d'autorité, de capitalisation, de reprise, d'activité et d'efficience demeurent explicitement recensés. Pas de déclaration de conformité globale, de preuve LIVE/REAL exhaustive, ni de levée d'un FAIL par l'appréciation positive de Morris. Pas de test supplémentaire requis pour clôturer cette session par décision Morris.

### 13.7 — Continuité vers la capacité suivante, sans GO de construction

Morris souhaite reprendre le chantier déjà amorcé d'exécution/réalisation et de restitution des résultats : ensemble cohérent de capacité produit, pas simple amélioration d'écran. Préparer ensemble la trajectoire avant tout mandat technique. La Roadmap candidate situe la réalisation gouvernée et les résultats en Livraison 2 ; le contrat CA existant définit déjà des responsabilités et invariants à réexaminer. Ne pas recommencer à zéro ni inventer un nouveau modèle d'exécution. Ne pas déclarer la Livraison 1 globalement acceptée par déduction ; son gate et la trajectoire exacte seront arbitrés séparément.

À la reprise : pré-check Git main/candidat et code réellement disponible, inventaire de l'existant D3/D6/D7/D8/D9, contrats et preuves, puis résultat utilisateur end-to-end attendu : intention et préparation proportionnée → contrat exact et décision Pilote → dispatch gouverné et tentative durable → activité et gestion d'incertitude/STOP → remise des résultats, preuves et écarts → analyse Nora et décision de suite. CA-04–08, séparation autorité/exécution/preuve, Git conditionnel, pas de résultat fictif. Qualifier les réserves ayant un blast radius direct (mandat Git, reprises/ACK, activité et attribution, contexte) avant chaque gate d'effet, sans transformer la poursuite en une série de micro-correctifs amont. L'efficience/allocation cognitive et les autres réserves restent dans la trajectoire à arbitrer ; pas de nouvelle politique ou refonte imposée.

**État : R5 IN PROGRESS / ML5 OPEN / CAMPAGNE ATELIERFLUX CLOSED WITH RESERVES / LIVRAISON 1 NOT ACCEPTED (gate global non prononcé) / LIVRAISON 2 À REQUALIFIER / Gate C OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.** Aucun GO Cursor, exécution, Git projet, PR, merge ni promotion par cette actualisation.
