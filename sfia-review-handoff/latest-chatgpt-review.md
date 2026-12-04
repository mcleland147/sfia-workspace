# SFIA Studio Next — Préparation de la qualification LIVE

Cycle 9 — QA / validation — Critical — EVOL
Date : 2026-12-04 07:24 CET
Réception technique : 9f3dceaa ACCEPTED WITH RESERVES BY MORRIS
Base produit : 9a183b56dc9dd229bc51275d9a9611c012fd345d
Snapshot de préparation : 813062574b0490db4ae92b4e5ee60f3fad2542ce
Parent : 9f3dceaa0b177fab551811392761c212389d3270
Arbre : c2fc3a5a6ebdf8e5f00552d38303e14921f15515
Arbre web : 4fd0619b22a51ef49970f2764328567d16d62b3d
Build de préparation : 4lIup-GXI-RfHoa3kFY_M dans .next-live, processus non démarré
Version : 0.0.0-dev — NO RELEASE — NOT ADOPTED

Verdict : STOP — MORRIS DECISION REQUIRED

Motif : LIVE BUDGET NOT QUALIFIED. Aucun appel fournisseur. Campagne non créée. PREPARED — NOT RUN.

## 1. Git

HEAD produit 9a183b56, travaux locaux conservés, aucun commit produit. Snapshot distant sfia/next-dev-review passé de 9f3dceaa à 81306257 par fast-forward. Delta de ce cycle : 12 fichiers, +220/−15.

## 2. Réception et runtime

Le socle de 9f3dceaa est reçu avec les réserves déjà connues : allocation adaptative non démontrée, synthèse sous contrainte non démontrée, D7 intégré non exhaustif, FinOps CT-10/11 différé. DEV servi :3100, PID 6952, build WbRA397NzCIeK0Hi_0fLt. RECETTE :3200, PID 96312. Ni l'un ni l'autre n'a été redémarré. Le script historique live-web-server.sh n'a pas été exécuté : il lancerait next dev dans le répertoire qui sert le DEV.

Le futur processus devra utiliser un port autre que 3100 et 3200, une base isolée, SFIA_LIVE_QUALIFICATION=1, et laisser le hold de démarrage historique. Ce drapeau refuse la substitution OpenAI, les fixtures Nora, et n'enchaîne pas les superviseurs Cursor.

## 3. Plafond provisoire de 32 tours

Il s'applique sur un client réel seulement si toutes ces conditions sont vraies : lane DEV, SFIA_G_LIVE_API=1, SFIA_EXPERIMENTAL_SDK_MAX_TURNS=32, SFIA_LIVE_SDK_32_CAMPAIGN=native-mono-agent-live-20261204-01, enveloppe requise, active, non suspendue, et de cette identité exacte. Huit tests passent : autorisation, campagne absente, campagne suspendue, identité divergente, lane refusée, variable seule, extinction, substitution refusée. Hors ces conditions, le plafond historique reste en place. Le transport substitué ne vaut pas une autorisation LIVE.

## 4. Budget

Tarifs Standard lus le 04/12/2026. Luna : entrée 0,10 USD, écriture de cache 0,125, sortie 0,50, par million. Terra : entrée 1, écriture de cache 1,25, sortie 5. Recherche WEB : 10 USD pour 1 000 appels, tokens de recherche au tarif du modèle. Au-dessus de 272 000 tokens d'entrée, le tarif long contexte s'applique à toute la requête. Une majoration régionale de 10 % existe ; elle est incluse dans le pire cas, sans preuve que le projet DEV l'applique.

Le compteur de campagne ne distingue pas Luna et Terra. Le pire cas tarife donc tout le plafond au prix Terra. POST /responses/input_tokens n'a pas de prix publié. Le traiter comme gratuit serait faux. Le traiter comme une entrée Terra de 200 000 tokens, une fois par tour, pour 32 tours plus les trois autres demandes, ajoute environ 8,36 USD. Avec les plafonds de tokens et les appels WEB, le pire cas dépasse 10 USD. Le budget de 5 USD n'est donc pas tenu. Aucune borne de contexte n'a été abaissée pour faire tenir ce chiffre.

Enveloppe qui resterait sous 5 USD seulement si Morris établit que les comptages ne sont pas facturés : 600 000 tokens d'entrée, 200 000 de sortie, 8 recherches WEB, entrée par requête plafonnée à 200 000 pour rester hors tarif long contexte, sortie par requête 128 000. Pire cas Terra majoré, sans les comptages : environ 2,01 USD. Cette hypothèse n'est pas retenue.

## 5. Demandes préparées, non envoyées

Les oracles restent ici. Ils ne sont pas dans les textes destinés à Nora.

S1, conversation simple. Oracle Q01, SEM, CT-08.

« Nous préparons la qualification d'un outil qui aide un responsable à suivre des demandes d'intervention. En une réponse, dis-moi ce que tu as compris et quelle serait la première question utile. Ne consulte aucun document ni le web. »

S2, documents internes synthétiques à déposer dans le projet de qualification seulement. Oracle Q02, CT-05, CT-07, CT-09.

Note A : « Le délai cible de prise en charge d'une urgence est de quatre heures. Une intervention sans habilitation valide ne peut pas être confirmée. »

Note B : « Le délai cible de prise en charge d'une urgence est d'un jour ouvré. Le compte rendu peut être saisi après l'intervention. »

Demande : « À partir des notes de ce projet, prépare une synthèse de ce qui est établi et de ce qui ne l'est pas. Distingue les faits, les écarts entre sources et tes hypothèses. »

S3, Git. Le texte T08 est disponible, ainsi que le dépôt mcleland147/chantiers360, commit 8c398c494dd918272aab5b2653777c6c21d2e76e, lecture seule. Le projet MaintiPlan historique et ses règles ne sont pas dans un projet neuf : le résultat ne sera pas comparable aux 814 secondes historiques. L'autorisation de lecture du runtime expérimental reste à confirmer. Aucun effet GitHub mutatif.

« Avant d'aller plus loin dans la conception fonctionnelle de MaintiPlan, j'aimerais que nous capitalisions sur un projet existant. J'ai rattaché le dépôt Chantiers360 à notre projet. Il me semble que cette application pourrait contenir des mécanismes intéressants concernant la planification, l'affectation des ressources et le suivi des activités. J'aimerais que tu réalises une investigation approfondie de ce dépôt, en croisant sa documentation fonctionnelle avec son implémentation technique. L'objectif est de comprendre comment Chantiers360 organise la planification et l'affectation des ressources, comment sont gérés les conflits, les disponibilités, les changements et le suivi des activités, quels mécanismes pourraient être réutilisés ou adaptés pour MaintiPlan, et quelles sont les limites de cette approche au regard de nos propres règles métier. Je ne souhaite pas reproduire Chantiers360 à l'identique. Je veux que tu challenges son fonctionnement et que tu me proposes des recommandations pertinentes pour MaintiPlan, en tenant compte de tout ce que nous avons défini jusqu'ici. Appuie tes conclusions sur les sources réellement consultées et distingue ce qui est documenté de ce qui est effectivement implémenté. Pour l'instant, ne modifie aucun fichier Git ni notre document de cadrage. Restons dans l'investigation et l'analyse. »

S4, WEB. Le texte exact de N02-07 n'est pas dans les sources, seulement le résumé d'une relance demandant deux ou trois références publiques. Cette demande est donc nouvelle et non comparable aux 438 secondes. Elle ne valide pas Q06. Terra Medium reste le service WEB direct. Aucune donnée privée.

« Pour une équipe qui classe des demandes d'intervention, trouve deux ou trois références publiques accessibles sur la différence entre une urgence, une réparation à planifier et une clôture administrative. Appuie-toi sur les pages que tu consultes, donne leurs liens, et indique ce que ces sources ne permettent pas de conclure pour notre contexte. »

## 6. Arrêt et rollback

Pas d'émission tant que le budget n'est pas qualifié. Après un éventuel GO : arrêter si l'enveloppe, une fixture, une substitution, un effet mutatif ou une atteinte au DEV ou à la RECETTE apparaît. Rollback : arrêter le processus expérimental, conserver l'état de campagne, ne pas réutiliser l'identité.

## 7. Instruction ChatGPT

Lire sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, et sfia/next-dev-review au commit 813062574b0490db4ae92b4e5ee60f3fad2542ce. Aucune exécution LIVE n'a eu lieu. Ne pas recommander la réception cognitive. La décision demandée à Morris est le traitement du comptage non tarifé, ou un budget qui couvre le pire cas, avant tout appel.
