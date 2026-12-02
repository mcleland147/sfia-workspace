# Review Pack FULL — Activation et qualification WEB publique

Cycle 8 — Delivery / implémentation. Profil Critical. Typologie INC.
Capacité B1 / CA-02 / P0-03.
Date du rapport : 2026-12-02 17:06 Europe/Paris.
Versioning : NO RELEASE. Version technique 0.0.0-dev.
R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NOT ADOPTED.

## 1. Local Git Truth Check

Dépôt : mcleland147/sfia-workspace.
Main autorisé : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548.
Branche : fix/next-public-web-search, poursuivie depuis e250a6690771023aeb0df33c874ca8764eda9530, parent dictée 3fe150b7a359cc23383809705e520a35b056f24b.
HEAD local et distant : 46b50c7ac4f9cefd3bffd346b21fb533ba06ca61.
Arbre : 89af1d07068b75c9aa8c80f411c8a0230f556bd2.
Commits du cycle :
- faadfe7fbc99c9f75d770eac265c837b5c7fe53c, l'acte dédié est le message entier et la reprise du même tour réutilise la décision.
- c4a75860d16f9930011289764decbb194d24abc3, un seul sujet de catalogue déjà enregistré est la requête sortante.
- 46b50c7ac4f9cefd3bffd346b21fb533ba06ca61, constat de l'essai interrompu.
Auteur : mcleland147 <m.cleland@live.fr>.
Aucun reset, rebase, force push, merge, PR ou modification de main.

## 2. Correction R-WEB-01

extractPilotAuthorizedExactQueries n'accepte plus de texte autour de la commande. Le message entier doit être l'un de ces deux actes, espaces bordants normalisés :

Autoriser la recherche publique exacte : « requête »

AUTHORIZE_PUBLIC_QUERY: "requête"

Les apostrophes internes sont conservées. Une négation, un exemple, une condition, une seconde commande, une note finale ou une phrase ordinaire ne sont pas reconnus. Aucun catalogue de négations n'a été ajouté. L'écriture passe par bindDedicatedPublicQueryAct. La reprise du même sourceRef de tour relit la HumanDecision applicable au lieu d'en créer une seconde. L'empreinte, les droits, la portée, l'expiration et la révocation restent ceux de l'autorité existante.

## 3. Écart confirmé pendant l'essai

La première demande Node.js LTS, sur faadfe7f, n'a pas cherché. Nora a proposé une formulation différente de la requête du catalogue, et l'outil a demandé l'acte dédié. Le sujet était pourtant déjà enregistré par le jeton node.js.

c4a75860 corrige ce cas : si une seule entrée de catalogue est enregistrée pour le tour, et que la proposition n'est pas exactement cette requête, le serveur cherche la requête de catalogue. Un sujet sans entrée de catalogue reste en attente de l'acte du Pilote. Une proposition contenant un marqueur privé n'emprunte pas ce repli.

## 4. Enveloppe armée

Morris a confirmé dans Cursor les limites suivantes, puis l'émission a eu lieu. Campagne nouvelle g-web-public-20261202-proof. SFIA_G_WEB_PUBLIC=1 pendant l'essai seulement. SFIA_WEB_SEARCH_ENABLED=1. SFIA_WEB_SEARCH_LIVE=1. SFIA_WEB_SEARCH_ISOLATION_PROVEN non forcé.

- 12 tentatives HTTP Responses
- 3 recherches hébergées réservées
- max_tool_calls=1 injecté sur la réponse du worker qui porte l'outil hébergé
- 4 ouvertures directes
- 500 000 tokens d'entrée
- 60 000 tokens de sortie
- 100 000 tokens d'entrée et 10 000 tokens de sortie par requête
- 48 comptages d'entrée
- ouverture de page bornée à 8 secondes par l'existant
- pas de délai global de campagne : le STOP est la suspension des compteurs

max_tool_calls n'a pas été présenté comme un plafond financier. La mesure retenue est tool_usage.web_search.num_requests.

## 5. Preuve sur le projet fictif

Travail : http://127.0.0.1:3100/projects/proj_46b9a462-8b62-4f13-820b-2118791f07a0?surface=travail
Projet : Prototype situations fictives. Qualification isolée, données fictives, sans client réel. Le projet Assistant de conduite n'a pas été utilisé.

Après le correctif de catalogue, la même demande a lancé la recherche. Activité visible : orientation du travail, puis consultation des sources, 6 sources identifiées. Compteurs en fin d'essai :

- HTTP engagées et commises : 6 / 12
- recherches hébergées commises et mesurées : 1
- statut de mesure : MEASURED
- ouvertures directes : 2 / 4
- entrée mesurée : 70 734
- sortie mesurée : 772
- réservation de sortie : 60 000
- suspension : CAMPAIGN_OUTPUT_TOKENS_EXHAUSTED

Pages ouvertes, marquées PARTIAL dans la restitution :
- https://nodejs.org/en/download/current/
- https://nodejs.org/en/about/previous-releases

Quatre mentions nodejs.org sont restées DISCOVERED, sans URL distincte dans le texte rendu. Nora n'a pas livré la version LTS ni sa date de fin de maintenance. Le message visible est une restitution incomplète, statut UNKNOWN. Le scénario hors catalogue n'a pas été envoyé. Aucun retry. Aucun relèvement de plafond.

La réservation de sortie compte 10 000 tokens par tentative HTTP, pas les tokens mesurés. Six tentatives atteignent 60 000 alors que la sortie mesurée est 772. C'est le blocage. Il n'est pas contourné dans ce cycle.

## 6. Critères WEB-01 à WEB-13

WEB-01 : la seconde demande a mobilisé la recherche. La première avait demandé une autorisation inutile pour un sujet de catalogue.
WEB-02 : une recherche externe a été mesurée. La réponse utile n'a pas été consolidée.
WEB-03 : le parse strict et l'écriture simulée sont prouvés. Le parcours hors catalogue n'a pas été joué en LIVE.
WEB-04 : deux URL nodejs.org ont été ouvertes, en lecture partielle.
WEB-05 : la réponse sourcée attendue n'est pas au dossier.
WEB-06 : les deux URL affichées correspondent aux ouvertures. Aucune date de maintenance n'est citée comme un fait lu.
WEB-07 : la restitution distingue PARTIAL et DISCOVERED.
WEB-08 : le worker reste isolé. Le projet d'essai est fictif. Aucune exfiltration n'a été tentée.
WEB-09 : aucune instruction de page n'a produit d'effet métier.
WEB-10 : l'activité et les compteurs de campagne sont observés. La mesure hébergée vaut 1, pas zéro inventé ni ASSUMED_1.
WEB-11 : l'interruption est visible. Le motif de suspension est dans le ledger de campagne.
WEB-12 : les fichiers de dictée ne sont pas modifiés. Le bouton Dicter était présent. La dictée n'a pas été rejouée au micro.
WEB-13 : le candidat est poussé. Le runtime servi après rollback est WEB OFF.

## 7. Fin de campagne

La campagne est fermée. Le fichier live-campaign-state.json de cet essai est retiré. Le DEV servi ensuite a SFIA_WEB_SEARCH_ENABLED=0, SFIA_WEB_SEARCH_LIVE=0, sans SFIA_G_WEB_PUBLIC. Rollback WEB OFF, parce que l'essai n'a pas produit la réponse fonctionnelle et qu'une campagne épuisée ne doit pas rester la configuration du DEV.

## 8. Runtime après rollback

- SHA 46b50c7ac4f9cefd3bffd346b21fb533ba06ca61
- build WlkmieRFSP3oJMf067TJH
- node 45978 sur 127.0.0.1:3100
- journal : cursor=SCRIPTED github=SCRIPTED lane=DEV startupHold=historical
- PostgreSQL 127.0.0.1:5433, base sfia_next_dev, schéma de code 031
- RECETTE : node 17887 sur 127.0.0.1:3200, inchangée

## 9. Garde-fous

Pas de webSearchTool sur le run privé. Pas de migration. Pas de nouveau fournisseur. Pas de catalogue de négations. Pas de relèvement de plafond. Pas de scénario B forcé. Pas de HumanDecision écrite à la place de Morris. RECETTE non touchée.

## 10. Champs §9.1

1. Date et heure : 2026-12-02 17:06 Europe/Paris.
2. Local Git Truth Check : section 1.
3. Fichiers lus : registre, autorité, frontière de recherche, frontière d'émission, dossier A3, dossier de préparation.
4. Actions réalisées : parse strict, repli catalogue, enveloppe confirmée, essai, STOP, rollback, documentation.
5. Fichiers créés : aucun. Fichiers modifiés : registre, autorité, frontière, tests, delivery-history, dossier A3, dossier de préparation.
6. Diff stat du cycle : faadfe7f 6 fichiers +291/−55 ; c4a75860 2 fichiers +105/−7 ; 46b50c7a 3 fichiers +15/−5.
7. Validations : 110 tests au palier de l'autorisation, dont autorité, frontière, sanitize, enveloppe, compositeur et dictée. Deux tests de catalogue ajoutés ensuite et passés. Build de production. Essai navigateur sur le projet fictif.
8. Garde-fous : section 9.
9. Review pack réinitialisé : oui.
10. Review pack créé : oui, mono-cycle.
11. Niveau : full.
12. Review pack complété avant rapport final : confirmé. Pas de stub.
13. Review pack limité au cycle courant : confirmé.
14. Ouverture review pack : best effort, fichier local.
15. Réserves : réponse LTS non consolidée. Hors catalogue non joué. Réservation de sortie incompatible avec six tentatives à 10 000 tokens. Fidélité de dictée non bloquante. MP06 OPEN. MP07 OPEN.
16. Décisions Morris requises : oui. Un nouveau GO est nécessaire pour changer la réservation ou le plafond de sortie. Le maintien de l'activation WEB n'est pas demandé : le rollback OFF est appliqué.
17. Couverture : aucun fichier créé. Corrections et compteurs cités. synthesis only = no.
18. Review Handoff Git : required, publish-in-cycle. Source .tmp-sfia-review/chatgpt-review.md. Branche sfia/review-handoff. Fichier sfia-review-handoff/latest-chatgpt-review.md. Parent attendu : 2fbdc38a0292531f87d78f477d869846c2292bd8. Le SHA du handoff est vérifié après le publisher.
19. Verdict : ci-dessous. PUBLIC WEB FUNCTIONAL n'est pas prononcé.
20. Fake / Real : applicable oui. Déterministe : tests d'autorité et de frontière, recherche SCRIPTED dans le test de catalogue. LIVE : une recherche mesurée et deux ouvertures sur nodejs.org. Le parcours produit s'arrête avant la réponse sourcée. DETERMINISTIC PROVEN n'est pas présenté comme READY FOR REAL. Claims interdits : version LTS établie, citations de date, hors catalogue prouvé, MIXED prouvé, réception ML5.

## 11. Verdict

STOP — CAMPAIGN_OUTPUT_TOKENS_EXHAUSTED

La recherche publique a été exécutée et deux pages officielles ont été ouvertes. La réservation de 10 000 tokens de sortie par tentative a épuisé le plafond de 60 000 avant la restitution. La sortie mesurée est 772 tokens. Le DEV est revenu à WEB OFF. La campagne est fermée.

PUBLIC WEB FUNCTIONAL n'est pas prononcé.
G-WEB-MIXED n'est pas prouvé.
R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## 12. Instruction ChatGPT

> **Instruction ChatGPT obligatoire :**
>
> Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :
>
> branche : `sfia/review-handoff`
> fichier : `sfia-review-handoff/latest-chatgpt-review.md`
>
> ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment :
> - le cycle et le profil ;
> - la branche projet ;
> - le HEAD initial et final ;
> - la base main ;
> - les sources consultées ;
> - les fichiers créés ou modifiés ;
> - le contenu complet des fichiers créés ;
> - les sections complètes modifiées ou le diff utile ;
> - l'identité du contenu avant et après synchronisation, si applicable ;
> - les validations réalisées ;
> - la mergeabilité ou le statut Git attendu ;
> - les risques, réserves et écarts ;
> - les décisions Morris ;
> - le verdict du review pack ;
> - le commit et la vérification distante du handoff.
>
> **Après cette vérification**, ChatGPT doit produire une **synthèse globale du cycle** à destination de Morris comprenant **au minimum** :
> 1. l'objectif et le périmètre du cycle ;
> 2. les actions et changements réellement réalisés ;
> 3. les principaux résultats et validations ;
> 4. les risques, réserves, écarts ou éléments non couverts ;
> 5. la distinction entre observations, recommandations et décisions déjà validées ;
> 6. le verdict ChatGPT ;
> 7. la prochaine décision ou action attendue de Morris.
>
> La synthèse doit être compréhensible sans devoir relire l'intégralité du rapport Cursor ou du review pack, tout en restant fidèle au contenu du handoff Git.
>
> Elle ne doit **pas** transformer une recommandation, une hypothèse ou un résultat technique en décision validée sans GO Morris.
>
> Si le handoff est absent, obsolète, incohérent, incomplet ou synthesis-only, ChatGPT doit répondre :
>
> **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**
>
> Si Cursor annonce un handoff publié mais que le fichier distant reste ancien, absent ou incomplet, ChatGPT doit répondre :
>
> **REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**
>
> **Le rapport Cursor seul ne remplace pas le handoff Git.** ChatGPT doit lire depuis Git :
> branche `sfia/review-handoff` · fichier `sfia-review-handoff/latest-chatgpt-review.md`

END OF REVIEW PACK
