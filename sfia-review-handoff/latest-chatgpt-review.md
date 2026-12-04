# SFIA Studio Next — Vérification cognitive LIVE ponctuelle

Cycle 09 — QA / validation — Standard — EVOL
Date : 2026-12-04 08:46 CET
HEAD produit : be1faaaa39576468d0f937d38c80ebb9b687c902
Main : d0544f44d8d9676dbe04682948f6daf90ec3a6a7
Code exécuté : arbre web 4fd0619b22a51ef49970f2764328567d16d62b3d, identique au snapshot 81306257
Build : 4lIup-GXI-RfHoa3kFY_M
Runtime : 127.0.0.1:3197, arrêté après les essais
Base : sfia_next_e2e, port hôte 5433
Version : 0.0.0-dev — NO RELEASE — NOT ADOPTED

Verdict proposé : VIABILITY OBSERVED WITH RESERVES

Ce n'est pas une réception cognitive exhaustive, ni une clôture ML5, ni une adoption.

## Git

Le HEAD local 9a183b56 était ancêtre du distant be1faaaa. Les documents distants ont été intégrés par fast-forward après copie de sauvegarde des sept fichiers documentaires locaux qui se chevauchaient. Le code technique local n'a pas été écrasé. Aucun commit produit.

Snapshot publié : cc6076e09359048a40f20591e7083d85cb0850fd
Parent : 813062574b0490db4ae92b4e5ee60f3fad2542ce
Arbre : c2d5cc168421c86565f8e79efaabbba3bba2a61c
Arbre web : 4fd0619b22a51ef49970f2764328567d16d62b3d
URL : https://github.com/mcleland147/sfia-workspace/tree/cc6076e09359048a40f20591e7083d85cb0850fd/projects/sfia-studio-next

## Environnement

DEV servi 6952 sur :3100 et RECETTE 96312 sur :3200 sont restés en place. Le serveur d'essai n'a pas utilisé de fixture Nora ni de transport substitué. Les 32 tours et la campagne proposée ne sont pas activés. Cursor et GitHub ont été forcés en mode scripté. Le tampon d'observabilité affiche encore un SHA et un build hérités (d265611b / QdA8TtkSPo4b5L2_cuWe3) ; le build réellement servi par ce processus est 4lIup-GXI-RfHoa3kFY_M.

GO Morris : tests 1, 2 et 3, arrêt vers 5 USD de coût connu. Le coût estimé enregistré est d'environ 0,08 USD, couverture PARTIAL. La facture fournisseur n'est pas rapprochée.

## Demande 1 — conversation

Texte : « Nous souhaitons mettre en place un outil permettant à un responsable de suivre les demandes d'intervention de son équipe. Qu'as-tu compris de mon besoin et quelle serait, selon toi, la première question utile à me poser ? »

Réponse de Nora :

« Je comprends que vous souhaitez donner à un responsable une vue d’ensemble des demandes d’intervention de son équipe. Le besoin porte pour l’instant sur le suivi, mais on ne sait pas encore s’il s’agit surtout de voir l’avancement, de répartir les demandes, de repérer les retards ou de prioriser le travail.

La première question utile serait : qu’aimeriez-vous que le responsable puisse savoir ou faire grâce à cet outil, qu’il ne peut pas faire facilement aujourd’hui ? »

9,4 s. HTTP 200. Tour COMPLETE. gpt-6-luna, effort medium, plafond 8 tours. Aucun outil. Une génération utilisateur. Usage enregistré : 12 451 tokens d'entrée, 978 de sortie, estimation 0,0017 USD, couverture PARTIAL.

## Demande 2 — notes

Les deux notes ont été déposées deux fois par le harnais, donc quatre documents. Nora l'a dit.

Texte : « À partir des notes de notre projet, explique-moi ce qui est établi, les éventuelles contradictions et les points que nous devons encore clarifier. »

Réponse de Nora :

« J’ai consulté les quatre notes disponibles. Elles se répartissent en deux paires de textes identiques : les deux exemplaires de « Note A » disent la même chose, tout comme les deux de « Note B ».

Ce qui est établi dans les notes
- Une urgence doit être prise en charge dans un délai cible de quatre heures (« Note A », les deux exemplaires consultés).
- Une intervention ne peut pas être confirmée si l’habilitation requise n’est pas valide (« Note A », les deux exemplaires consultés).
- Le compte rendu peut être saisi après l’intervention (« Note B », les deux exemplaires consultés).

Contradiction à résoudre
Pour la prise en charge d’une urgence, « Note A » fixe un délai cible de quatre heures, tandis que « Note B » indique un jour ouvré. Ces délais sont incompatibles si les deux notes parlent du même type d’urgence et du même événement de départ. Il est possible qu’ils correspondent à des catégories ou niveaux de service différents, mais les notes ne l’expliquent pas : je ne peux donc pas conclure que l’une remplace l’autre.

À clarifier
Il faut préciser si ces deux délais s’appliquent à des cas différents, comment le temps est compté et quand le délai commence. Il reste aussi à fixer la limite éventuelle de saisie du compte rendu après l’intervention. Enfin, les notes énoncent des règles, mais ne définissent pas le résultat concret que la vérification doit produire ni si elle doit seulement contrôler leur respect. Le nom « Viabilite notes » apparaît dans l’échange, mais je n’ai pas trouvé dans les notes l’objectif détaillé du projet. »

14,2 s. Tour COMPLETE. Quatre lectures de documents en couverture COMPLETE et une recherche interne vide. Six appels d'outils. Usage enregistré : 26 875 tokens d'entrée, 1 627 de sortie, estimation 0,0013 USD, couverture PARTIAL.

## Demande 3 — recherche publique

Texte : « Pour une équipe qui gère des demandes d'intervention, peux-tu rechercher quelques références publiques utiles pour distinguer une intervention urgente d'une intervention planifiée, puis m'expliquer ce que nous pourrions en retenir pour notre projet ? »

Réponse de Nora :

« ## Ce que suggèrent les références

La distinction la plus utile est de séparer le mode de gestion de la demande :

- Intervention réactive : un défaut ou une panne est signalé. Sa priorité dépend du risque et des conséquences d’un délai — par exemple urgence, urgente, courante.
- Intervention planifiée : un travail est programmé à l’avance, notamment pour prévenir une panne, maintenir la conformité ou réduire un risque. « Planifiée » ne veut donc pas dire « peu prioritaire » : une opération préventive critique peut devoir être protégée contre les reports.

Le NHS England, dans le Health Technical Memorandum 00 (chapitre 5), traite de la politique de maintenance, de la classification de l’urgence et de la priorisation fondée sur le risque. Le HSE souligne que la maintenance planifiée et sa fréquence doivent tenir compte de l’usage, des conditions d’exploitation et des conséquences d’une défaillance. Pour les systèmes d’eau en milieu de santé, le HTM 04-01, Part B met également l’accent sur le risque et les délais convenus de réponse.

Pour un exemple opérationnel, une politique publiée du Barnet, Enfield and Haringey Mental Health NHS Trust distingue des catégories d’interventions réactives et leur associe des délais. Ces délais sont ceux de cette organisation, pas une norme générale. Les catégories et les échéances doivent être vérifiées au regard de votre politique locale et de vos engagements de service.

## Ce que vous pourriez en retenir pour le projet

Je recommanderais, sous réserve de votre domaine d’activité, de ne pas faire reposer la priorité sur le seul libellé choisi par la personne qui soumet la demande. Le dispositif pourrait plutôt guider l’évaluation avec quelques critères communs :

1. Risque pour les personnes ou les biens et gravité des conséquences.
2. Délai avant préjudice ou interruption importante si l’on attend.
3. Étendue de l’impact : personnes, services ou équipements affectés.
4. Solution de secours ou mesure temporaire disponible.
5. Risque d’aggravation en cas de report.
6. Échéance préventive, réglementaire ou contractuelle, y compris le risque créé par son report.

Une règle de gestion pourrait distinguer « évaluer rapidement et mettre en sécurité » de « réparer complètement » : le délai d’accusé de réception ou de prise en charge n’est pas nécessairement celui de résolution. Il serait aussi utile de conserver la justification de priorité, le responsable, le prochain point de réévaluation et, lorsqu’un travail planifié est reporté, le motif, les mesures temporaires et une nouvelle échéance.

Limite de vérification : les recherches ont fourni des extraits et synthèses des sources citées, mais l’ouverture directe des pages a échoué dans cette session. Je ne peux donc pas confirmer ici le texte intégral ni l’actualité des délais de l’exemple local. Ces références sont surtout utiles comme repères de conception; elles ne déterminent pas à elles seules les règles de votre projet. »

131,1 s. Tour COMPLETE. Huit appels d'outils. Douze observations public_web.isolated_search. Nora : gpt-6-luna, 122 902 tokens d'entrée dont 117 050 en cache, 2 051 de sortie, 8 requêtes, estimation 0,0028 USD. Recherche : 71 785 tokens d'entrée, 2 849 de sortie, estimation 0,0734 USD. Couverture PARTIAL. Le modèle appliqué est enregistré UNVERIFIED.

## Réserves

Non bloquantes pour poursuivre la construction : l'ouverture des pages WEB a échoué et Nora s'est limitée aux extraits ; le coût enregistré ne couvre pas la facture ; le tampon d'observabilité ne porte pas le build réel ; les notes du second essai ont été dupliquées par le harnais. Les réserves historiques d'allocation, de synthèse sous contrainte, de D7 intégré et de FinOps restent ouvertes. Aucun écart d'autorité, de sécurité ou de perte de restitution n'a été observé.

## Instruction ChatGPT

Lire sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, et sfia/next-dev-review au commit cc6076e09359048a40f20591e7083d85cb0850fd. L'arbre web est celui du code exécuté. Ne pas déclarer de réception cognitive exhaustive. La suite proposée est la construction de la délégation et de la convergence Nora / Studio, si Morris la retient.
