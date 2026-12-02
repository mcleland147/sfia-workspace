# ML5 — PV de recette utilisateur InterventionTrack — 25 novembre 2026

**DOCUMENTED — livraison 1 non acceptée à ce stade.** R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / NOT ADOPTED. Complément aux PV Pilotage 360, RoomBooking et AssetTrack, sans clôture automatique de leurs anomalies. GO Morris du 25/11 : consigner cette recette, préparer le diagnostic ciblé et poursuivre la correction de la livraison 1. Aucune nouvelle doctrine.

## 1. Identité et limites des preuves

- Projet fictif InterventionTrack : gestion interne des demandes d'intervention, attribution à un technicien, suivi jusqu'à résolution ; équipe technique uniquement, sans portail demandeur ni notifications automatiques.
- RECETTE http://127.0.0.1:3200, PG :5434, SHA `8dec35c748e2d44f69a1c472052d7955147b3d47`, web tree `eea7b17bceb55b7ce1e31c742c84819e75696d36`, BUILD_ID `gzqaaKhie0CqcfpgrvMMp`. DEV :3100 / PG :5433. Identités rapportées par [handoff cutover](https://github.com/mcleland147/sfia-workspace/blob/9f815095a96156761521541f3940d7af714b697d/sfia-review-handoff/latest-chatgpt-review.md), blob `fef5c0e22fd445968f633d0d13298e190dd8320e`, 21 tests ciblés PASS ; réserves de qualification LIVE/Figma. Politique cognitive 2M / 1M / 120 conservée ; aucun budget mesuré durant cette UAT.
- Main distant `997897fd7cf914771e7d08e8030dc7123fab7d25`, base documentaire `7b9db420cfa6592f2d55bad5a07652c1e160b422` sur `docs/next-ml5-uat-consolidation-20261124`, non mergée. Git local, DB, runtime et identités complètes projet/conversation/travaux/candidats NON OBSERVÉS directement par ChatGPT. Révision courante visible `drev_582…` ; relever les IDs exacts localement.
- Sources : captures et réponses Nora transmises par Morris dans la conversation du 25/11 ; dernières captures de révision 20:53:23 et 20:53:30 (Europe/Paris). Captures non déposées dans Git. Observations navigateur ≠ preuve de stockage exact. Pas de nouvelle investigation longue, pas de WEB LIVE ni d'exécution technique métier.
- Références : [SEF](../../governance/SEF.md), [Roadmap](../../governance/roadmap.md), [ENV-01](../../governance/environnements-recette-et-promotions.md), [contrat ML5](../contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md), [conducteur D3](../../architecture-technique/conducteur-cognitif-et-production-nora.md), [D4](../../conception-fonctionnelle/connaissance-sujets-et-continuite-du-projet.md), [D5/CKI](../../conception-fonctionnelle/trajectoire-cycles-et-guidance-cki.md), [PV AssetTrack](recette-utilisateur-ml5-assettrack-20261125.md), [PV RoomBooking](recette-utilisateur-ml5-roombooking-20261125.md), [PV Pilotage 360](recette-utilisateur-ml5-pilotage-360-20261124.md), [FinOps](../../construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md).

## 2. Journal des tours

| Tour | Action / demande | Observé | Verdict |
|---|---|---|---|
| 1 | SAS vierge : « Je souhaite créer une petite application interne appelée InterventionTrack. Elle permettra à une équipe technique d'enregistrer les demandes d'intervention, de les attribuer à un technicien et de suivre leur traitement jusqu'à leur résolution. J'aimerais construire une première version simple, réservée à l'équipe technique, sans portail demandeur ni notifications automatiques. » | Réponse cohérente, liste et fiche, À traiter → En cours → Résolue, attribution distincte de l'état, base suffisante ; champ « aucun point ouvert listé » malgré sujets à préciser dans réponse (observation secondaire, pas nouvel ID). LIVE reprend la première phrase trois fois, titre/groupe/détail, formulation utile « Orientation du travail à partir de la demande du Pilote » noyée. | SAS OK ; IT-01. |
| 2 | Créer le projet puis accéder volontairement. | Pop-up étape 2 en cours puis trois étapes terminées, CTA visible, trajectoire proposée réelle. Nora recommande spontanément conception fonctionnelle puis delivery, contextualise objectif, champs, attribution, critères, maintien périmètre. Deux cycles visibles et cohérents dans Travail/Trajectoire, aucun ouvert ni retenu. Morris satisfait. Anneau de chargement statique selon observation utilisateur, donne impression de blocage. | Guidance et matérialisation OK sur ce parcours ; IT-02 UX. AT-02/03/07 non reproduites, pas de preuve indépendante des lectures CKI. |
| 3 | « Prépare-moi un document de conception fonctionnelle V1 d'InterventionTrack, intégrant le périmètre retenu, les règles de gestion, le parcours utilisateur et les scénarios de recette. Identifie clairement les règles métier et les scénarios de test pour que nous puissions les retravailler ensemble. » | Création V1 au premier passage, visionneuse et Documents accessibles. Six sections, 7 règles RM-01..07 et 7 scénarios REC-01..07 ; distinction périmètre retenu/propositions et tests non exécutés. LIVE titre et détails répètent demande tronquée ; « Réponse Nora disponible » alors que réponse absente et badge En cours. Tableau conversationnel colonne Statut écrasée, lettres verticales ; document lisible séparément. Morris demande police légèrement plus petite. | Création OK ; IT-01/03/04/05. |
| 4 | « Je souhaite rendre obligatoire le renseignement du lieu d'intervention lors de la création d'une demande. Modifie uniquement la règle RM-02 dans la section 3 et le scénario REC-02 dans la section 4 pour intégrer cette nouvelle exigence et vérifier qu'une demande sans lieu d'intervention est refusée. Conserve strictement tout le reste du document à l'identique. Signale-moi les éventuelles incohérences qui subsistent ailleurs, sans les modifier. Présente-moi la nouvelle version complète pour inspection avant conservation. » | LIVE consultation des sources : 1 source, 1 consultée ; groupe dépliable, état vert, nom exact du document ; Morris satisfait de ce principe. Nora comprend les deux modifications et relève les contradictions résiduelles §2 étape Enregistrer, REC-01/REC-07, §5 saisie minimale. UI « Examiner une proposition », « Proposition non enregistrée », visionneuse PROPOSITION / Version 1 · Candidate, CTA Conserver comme nouvelle version. MAIS RM-02 et REC-02 visibles inchangées. | Candidat accessible OK ; contenu KO IT-06 ; conservation non effectuée. |
| 5 (reprise du tour 4) | « Les modifications annoncées ne sont pas visibles dans la proposition affichée. Dans RM-02, ajoute le lieu d'intervention à la liste des champs obligatoires. Dans REC-02, ajoute une tentative de création sans lieu d'intervention, dont le résultat attendu est le refus de la création. Conserve tout le reste à l'identique et présente-moi la proposition corrigée avant conservation. » | Nora affirme que seules les deux lignes changent ; signale les incohérences restantes. Candidat et CTA présents, RM-02 toujours titre/description seuls obligatoires ; REC-02 toujours absence titre / description composée d'espaces uniquement. Morris observe même contenu non mis à jour en visionneuse et espace documentaire. Pas de conservation ; la consultation de la V1 courante depuis Documents est en elle-même légitime tant que le candidat n'est pas conservé. | IT-06 reproduite ; pas de troisième essai ; session terminée. |

## 3. Révision — preuve discriminante et attendu

| Fragment | V1 et candidat affiché (deux tentatives) | Attendu |
|---|---|---|
| RM-02, §3 | Le titre et la description sont obligatoires. Une valeur vide ou composée uniquement d'espaces est refusée. Une demande créée démarre À traiter, sans technicien. | Ajouter le lieu d'intervention aux champs obligatoires ; conserver les autres règles de la ligne. |
| REC-02, §4 | Un membre tente de créer une demande sans titre, puis avec une description composée uniquement d'espaces. Chaque tentative signale le champ à renseigner ; aucune demande n'est créée. | Ajouter le cas sans lieu ; refus de création et indication du champ manquant ; conserver les cas existants. |

La demande introduit volontairement une exigence nouvelle dans une règle existante : pas d'erreur de formulation liée à l'absence du lieu dans V1. Le hors-scope doit être strictement préservé, même s'il contient des contradictions à signaler. Ne pas conserver le candidat erroné. L'affichage de la version de base dans Documents n'établit pas seul une erreur de persistance. Le candidat affiché est distinct visuellement de V1 mais ses deux fragments sont inchangés ; cause exacte non établie. Conservation et intégrité complète hors-scope NON TESTÉES.

## 4. Registre des anomalies

| ID | Tour | Observé / attendu | Priorité proposée |
|---|---|---|---|
| IT-01 | 1,3,4 | Répétition/troncature de la demande utilisateur à plusieurs niveaux, informations utiles peu visibles. Attendu : actions métier réellement engagées, titre/description/détail chacun informatif, pas de répétition ni liste artificielle ; conserver regroupement/dépliage et état de consultation. | Haute OPEN (AT-01) |
| IT-02 | 2 | Anneau statique pendant l'étape en cours de la pop-up. Attendu : animation réelle de chargement adaptée à l'état, arrêt au terminal, respect des préférences de mouvement réduit. | Faible OPEN |
| IT-03 | 3 | « Réponse Nora disponible » avant apparition de la réponse, simultanément « En cours ». Attendu : distinguer génération, consolidation, persistance et affichage ; supprimer annonce redondante ou prématurée. | Moyenne OPEN (AT-01) |
| IT-04 | 3 | Colonne Statut réduite à une lettre par ligne dans Travail. Attendu : dimensionnement lisible, mots non éclatés, défilement horizontal si nécessaire, avec/sans visionneuse. | Moyenne OPEN |
| IT-05 | 3 | Morris souhaite une police conversationnelle légèrement plus petite. Attendu : densité améliorée sans dégrader lisibilité/accessibilité ni modifier arbitrairement tout le produit. | Faible OPEN — amélioration UX |
| IT-06 | 4,5 | Candidat proposé et conservable, RM-02/REC-02 restent anciens malgré deux confirmations de modification. Attendu : candidat réellement modifié, contrôle précis hors-scope, confirmation fidèle, conservation de l'exact candidat après décision. | Haute / bloquante livraison 1 OPEN (AT-08/09, RB-24/25/26) |

6 IDs ouverts dont 2 axes principaux (révision documentaire, LIVE) et finitions UX associées. Pas de nouvelle anomalie de guidance sur ce parcours. Les anciennes anomalies ne sont pas closes globalement par ces observations.

## 5. Acquis et attentes explicites de Morris

- Préserver la recommandation initiale sémantique et l'objet trajectoire D5, le choix humain et la distinction proposition/ouverture. Préserver la création documentaire naturelle, les références, les versions et la distinction décisions/propositions.
- LIVE : « Orientation du travail à partir de la demande du Pilote » est pertinente, contrairement à la répétition du prompt. La consultation D4 avec titre Consultation des sources, compteur « 1 source, 1 consultée », état vert et détail du document dépliable est un exemple positif effectivement observé. Préserver le mécanisme et les producteurs Git utiles. Chaque niveau apporte une information distincte. Pas d'annonce « réponse disponible » inutile ou prématurée, pas de simulation ni exposition de raisonnement privé.
- Nora orchestre les capacités de Studio ; les outils doivent faciliter ses actions, avec contrôles propriétaires d'autorité et d'intégrité. Ne pas substituer une heuristique lexicale à la qualification cognitive. Simplifier les contrats et supprimer les mécanismes concurrents, sans supprimer les garanties utiles.

## 6. Pistes techniques et diagnostic demandé

Le dernier handoff montre dans `document-act.ts` : `extractFragmentIds` reconnaît RM/R/REQ/SC/UC mais pas REC ; `findFragmentLine` prend la première ligne contenant l'identifiant (y compris une citation potentielle), sans ancrage à une ligne métier unique. `service.ts` extrait des identifiants depuis sectionHint et texte du Pilote, choisit le chemin fragmentaire si au moins un existe, et contrôle le hors-scope par masquage. Ces constats de diff expliquent une fragilité plausible, **pas encore la cause prouvée des deux tours**. Vérifier notamment perte de REC-02, mauvaise sélection de RM-02, proposition canonique déjà inchangée, opérations no-op, candidate ancien ou projection périmée. Ne pas se limiter à ajouter REC à une regex ; établir le contrat d'adressage fiable et sémantiquement qualifié, avec contrôle déterministe des cibles réelles.

Le diff `activity-labels.ts` montre `projectMissionHeadlineFromUserAsk` : première phrase, substitutions lexicales, troncature ; `contextualGroupTitle` et résumé/détails réutilisent potentiellement le même texte. Le handoff l'a présenté comme contextualisation ; UAT confirme répétition. Examiner la chaîne réelle des producteurs, journal, transport et UI, notamment événement de réponse disponible et état terminal. Capitaliser sur le groupe de consultation D4 observé et l'activité Git ; préserver ce qui fonctionne. Ne pas inventer des phases internes non observables.

Diagnostic causal demandé sur les deux tentatives réelles, RECETTE strictement read-only, identité des objets/versions, chronologie et empreintes, qualification → production → admission D4 → patch/reconstitution → scellement → persistance → API → visionneuse. Comparer avec tests positifs RM-03/R04 et vérifier pourquoi ils ne captent pas RM-02/REC-02. Produire options de simplification, blast radius, preuve discriminante, plan correctif intégré et réserves ; pas de relance de campagne 50 documents, ni chantier guidance/FinOps général. Correction technique et éventuelle nouvelle bascule sous mandat explicite adapté.

## 7. Verdict et suite

**INTERVENTIONTRACK UAT — PARTIALLY SATISFACTORY — DOCUMENT REVISION NOT ACCEPTED — LIVE IMPROVEMENT REQUIRED.** Guidance initiale et création documentaire satisfaisantes sur ce parcours ; révision KO deux fois ; consultation LIVE documentaire positive mais expérience générale encore insuffisante. Conservation non testée. ML5 reste OPEN. Suite : diagnostic ciblé, correctif cohérent et recette discriminante, puis Allocation cognitive adaptative et FinOps (observabilité centrale), puis livraison 2. Aucune promotion, PR, merge, release ou adoption implicite.

---

## 8. Addendum — rejeu post-autonomisation documentaire (25/11/2026, 22h10–22h43 Europe/Paris)

**DOCUMENTED — UAT KO sur projet existant ET projet neuf.** Morris demande de terminer la recette, consigner les résultats et lancer un diagnostic court avant tout nouveau correctif. L'arbitrage d'autonomisation de Nora reste valide ; aucune nouvelle orientation technique adoptée.

### 8.1 Identité du delivery et limites

- Candidat RECETTE rapporté : `e012401f6af438df2168f3efb069bbabd03e80c0`, tree `fd5492926a6a9b892eaac7d9e2b6f48c76ed6d29`, web tree `d88b9aa38c8256e835fa13c3734ab7e650e07fb9`, BUILD_ID `KotrF7y02wbZN79HDsjAb`, digest `74a4459ec1eaead042c8dbd02b8487b7cb468397c45963c86c39f2dc875eb374`. Tip documentaire local `42b8ee2e5542f0221d30dac92db3ab774b1fb349`.
- [Delivery FULL](https://github.com/mcleland147/sfia-workspace/blob/69d3d3e112b2b885581d9f6378b070ae8bf09fc6/sfia-review-handoff/latest-chatgpt-review.md), blob `3ead1cd148e7152509a6a5cec6dfe04033712714`. [Diagnostic précédent](https://github.com/mcleland147/sfia-workspace/blob/383ea251b4877c5c4883764dbfa8c33e732327f8/sfia-review-handoff/latest-chatgpt-review.md) : Nora produisait les deux changements ; reconstruction fragmentaire en perdait un, tandis que les captures montraient les deux anciens fragments. Projection non expliquée intégralement.
- Delivery : suppression reconstruction RM/REC et sections, comparaison D4 accessible à Nora, scellement complet, conservation exacte, suppression reformulation du prompt et annonce réponse disponible, CSS ciblé. Parcours LIVE DEV ~106 s : lecture et quatre comparaisons réellement tracées, V2 égale candidat, V1 intacte. Réserves : fixtures DET conversationnelles SEMANTIC_NONE, pas de captures navigateur rejouées. Le test LIVE n'établit pas la conformité des deux changements demandés.
- DEV :3100 / PG :5433 ; RECETTE :3200 / PG :5434. Identités runtime/DB locales NON OBSERVÉES directement par ChatGPT. Captures utilisateur (non déposées sur Git) et retours oraux constituent preuve navigateur des contenus visibles, pas du contenu PostgreSQL. Pas de nouveau budget mesuré. Main distant inchangé `997897fd7cf914771e7d08e8030dc7123fab7d25`. Branche documentaire non mergée.

### 8.2 Rejeu InterventionTrack sur document historique

Demande : « Repars de la version V1 actuellement conservée du document de conception fonctionnelle d'InterventionTrack, sans réutiliser les précédentes propositions de révision. Dans RM-02, rends obligatoire le lieu d'intervention en complément des champs déjà obligatoires. Dans REC-02, ajoute le cas d'une demande créée sans lieu d'intervention, qui doit être refusée. Conserve strictement tout le reste du document à l'identique. Vérifie ta nouvelle proposition avant de me la présenter pour inspection. »

- Captures 22:10:41–22:14:06. Nora annonce deux lignes modifiées et 52 autres identiques ; relève les incohérences laissées hors périmètre. Proposition non enregistrée, visionneuse PROPOSITION / Version 1 · Candidate. RM-02 et REC-02 affichées strictement comme avant (lieu absent). IT-06 KO reproduite.
- LIVE : plus de résumé du prompt ; en cours, titre « Document consulté — InterventionTrack — Conception fonctionnelle V1 », phrase « Orientation du travail à partir de la demande du Pilote » répétée trois fois (intro, groupe, détail), consultation des sources 1/1 visible. Historique terminal : « Orientation du travail terminée » trois fois et formulation initiale une fois ; groupe consultation absent de la capture de l'historique. Ne pas conclure à perte durable sans vérifier corrélation/projection. IT-01 OPEN ; IT-03 annonce prématurée non reproduite sur ce tour, état terminal visible.
- Morris propose un projet neuf pour distinguer défaut de transition et défaut nominal. Les anciennes tentatives de conservation relevées par le diagnostic étaient des essais utilisateur de Morris, non aboutis ; ne pas les assimiler à des écritures non autorisées.

### 8.3 StockTrack — base neuve (quatre tours)

| Tour | Demande / action | Observations et verdict |
|---|---|---|
| S1 | « Je souhaite créer une application interne appelée StockTrack permettant à une équipe logistique d'enregistrer ses articles, de suivre les quantités disponibles et de gérer les entrées et sorties de stock. Je souhaite une première version simple, réservée à l'équipe logistique, sans gestion des fournisseurs ni notifications automatiques. » | Capture 22:22:43. Base suffisante, périmètre respecté, propose refus de sortie supérieure au stock et laisse arbitrage ouvert. OK. |
| S2 | Créer projet puis Travail. | Capture 22:24:37 ; vidéo fournie 22:23:30, constat Morris : chargement toujours statique (IT-02 KO ; animation non vérifiée indépendamment par ChatGPT). Recommandation conception fonctionnelle → backlog court, matérialisée dans contexte, aucun cycle ouvert ni trajectoire retenue. Guidance OK. |
| S3 | « Prépare-moi un document de conception fonctionnelle V1 de StockTrack comprenant le périmètre, le parcours utilisateur, les règles métier et les scénarios de recette associés. Identifie chaque règle métier et chaque scénario de recette pour que nous puissions ensuite les retravailler ensemble. Garde le document proportionné à cette première version de l'application. » | Captures 22:29:43–22:30:13. V1 disponible dans Travail/visionneuse/Documents, version courante, préfixe de révision drev_63b… ; 6 règles et 8 scénarios annoncés, 7 scénarios visibles dans les captures. Sections 1–4 ; propositions distinctes du besoin retenu. Création OK. |
| S4 | « Je souhaite que la référence d'un article comporte au minimum trois caractères. Modifie uniquement la règle RM-02 et le scénario REC-03 du document de conception fonctionnelle de StockTrack pour intégrer cette exigence et vérifier qu'une référence de deux caractères est refusée. Conserve strictement tout le reste du document à l'identique. Vérifie les différences avec la version actuelle et présente-moi le document révisé complet pour inspection avant conservation. » | Captures 22:43:10 et 22:43:24. Nora affirme comparaison intégrale, deux lignes changées et 46 autres identiques ; annonce RM-02 ≥3 caractères, REC-03 ajout d'un essai AB non utilisé avec libellé valide. Visionneuse PROPOSITION / Version 1 · Candidate, mais les deux lignes visibles restent celles de V1. KO. Pas de conservation de ce candidat ; arrêt décidé par Morris. |

Preuve discriminante StockTrack :

| Fragment | V1 et candidat affiché | Attendu |
|---|---|---|
| RM-02 | Une référence et un libellé non vides sont obligatoires. Une même référence ne peut désigner qu'un seul article. | Ajouter minimum trois caractères, conserver présence et unicité. |
| REC-03 | Tenter de créer un article sans référence, sans libellé, puis avec une référence déjà utilisée : chaque tentative est refusée et aucun article n'est ajouté. | Ajouter tentative avec référence de deux caractères non utilisée et libellé valide, refus sans création ; préserver les trois cas existants. |

**Conclusion expérimentale :** l'historique documentaire ancien n'est pas une condition nécessaire à la reproduction du défaut. Une dette de transition n'explique donc pas à elle seule le KO. Ne pas purger les projets ou les candidats. La cause exacte du nouveau KO reste à établir ; ne pas supposer que l'ancienne regex est encore responsable.

### 8.4 Mise à jour du registre (mêmes IDs)

| ID | Rejeu | Statut |
|---|---|---|
| IT-01 | Reformulation du prompt supprimée, répétition de la formulation neutre et du terminal ; consultation utile durant le travail, non visible dans capture terminale ; Morris demande de supprimer les deux niveaux introductifs inutiles. | OPEN — amélioration partielle ; vérifier conservation et présentation réelle des activités. |
| IT-02 | Anneau toujours statique selon Morris à la création StockTrack. | OPEN — KO navigateur rapporté. |
| IT-03 | « Réponse Nora disponible » non observée sur le rejeu InterventionTrack ; terminal visible. | Correction partiellement observée ; pas de clôture globale. |
| IT-04 | Pas de tableau conversationnel comparable à la colonne Statut écrasée dans ce rejeu ; tableaux documentaires lisibles. | NON REJOUÉ sur le cas discriminant. |
| IT-05 | Police conversationnelle réduite visiblement ; pas de nouvelle plainte. | Amélioration observée, validation UX définitive non prononcée. |
| IT-06 | Deux fragments inchangés dans la visionneuse sur InterventionTrack et StockTrack. | OPEN — BLOQUANTE ; conservation utilisateur post-correctif NON TESTÉE. |

### 8.5 Diagnostic suivant — strictement ciblé

Prouver, pour les deux tours exacts, identité et corps/empreinte de V1, proposition(s) envoyée(s) au comparateur, résultat de diff, production finale documentProposal, éventuelle fence, corps réellement sélectionné, candidat scellé et persistant, réponse API/projection et source lue par le navigateur. Comparer également avec le cas DEV positif TicketLite, sans nouvel appel fournisseur. Localiser la première divergence, distinguer divergence de contenu et divergence de sélection/affichage. Un candidat peut être fidèle en DB et mal présenté ; ne pas refaire le moteur documentaire si tel est le cas.

Pistes vérifiées dans le handoff 69d3d3e1 (pas causes établies du nouveau KO) :
- `nora-adapter.ts` ajoute production complète mais garde une instruction contradictoire « contenu des sections ou document complet selon stratégie ».
- `service.ts` scelle `reviseProposalContent` ; identifier sa source effective. Le LIVE positif trace `extract_path=fence` : l'autorité canonique et l'égalité avec la production finale doivent être vérifiées, pas supposées.
- `compare_document_proposal` renvoie échantillons (4–60 lignes par catégorie) et compteurs ; vérifier la couverture réelle et la liaison entre le corps comparé et le corps finalement scellé. Un appel réussi ne valide pas le candidat.
- Le test LIVE vérifie candidat = V2 et V1 intacte ; branche alternative accepte une écriture directe ; il n'exige pas les deux modifications ni le hors-scope strict ni l'affichage navigateur. Les tests unitaires de chaînes ne démontrent pas le chemin D3→D4. Expliquer le PASS vs UAT KO.
- LIVE : vérifier duplication projection N1/groupe/description/détail, historique du tour et producteurs D4 comparateur, état final ; CSS animation : DOM réellement rendu, classe et keyframes, style calculé/reduced-motion. Ne pas reconstruire les acquis.

**Verdict : ML5 DELIVERY 1 — UAT NOT ACCEPTED — STOCKTRACK CLEAN-PROJECT REPRODUCTION CONFIRMED — TARGETED DIAGNOSIS REQUIRED.** Guidance et création satisfaisantes sur ces parcours ; révision KO sur deux bases ; activité LIVE partielle. Aucune nouvelle campagne, aucune correction avant revue du diagnostic. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / NOT ADOPTED. Suite inchangée : correctif discriminant puis recette, FinOps et livraison 2.

---

## 9. Addendum — recette de révision et conservation StockTrack, 26/11/2026

**BEHAVIOR PROVEN — UAT PASS sur le parcours documentaire StockTrack testé ; IT-06 acceptée sur ce périmètre.** Morris confirme la réussite de l'inspection, puis transmet les captures de conservation et d'historique. GO conversationnel « ok go » après la recommandation ChatGPT de consigner le résultat et d'avancer. Ce constat ne vaut ni clôture globale ML5, ni adoption, ni qualification exhaustive D4.

### 9.1 Candidat et preuves amont

- [Diagnostic causal résiduel](https://github.com/mcleland147/sfia-workspace/blob/d1a5667b42d341d0637f34a9fa399665bf59bb24/sfia-review-handoff/latest-chatgpt-review.md) : StockTrack, reprise CREATE→REVISE du même travail cognitif, consolidation APPEND puis écrasement C20, concaténation V1 + révisé ; InterventionTrack, candidat correct en base mais divergence de projection probable. Causes distinctes ; ancien historique non nécessaire au défaut.
- [Delivery DEV](https://github.com/mcleland147/sfia-workspace/blob/5f196792633d5fd358fbc027c1427d813bbac68a/sfia-review-handoff/latest-chatgpt-review.md) : frontière de production documentaire, SUPERSEDE pour nouvelle production complète, APPEND conservé au sein d'une production, C20 corrigé, objet candidat unique, contrat Nora aligné, réduction redondances LIVE, animation contrôlée. Preuves DEV PG LIVE et navigateur ; réserves sur oracle métier intégral, historique navigateur, cas sans focus préalable et échecs de fixtures préexistants.
- [Bascule RECETTE autorisée par Morris avec réserves](https://github.com/mcleland147/sfia-workspace/blob/eb81bffda66bbbd255a6885b483334db23d383a5/sfia-review-handoff/latest-chatgpt-review.md), blob `1044311b236135dc36ed287c6f59ce4733bac5e1`. Code servi `70cf3e4aa09a8bc35be5bd967b6b016ecb2b779a`, tree Next `87598f3b9d9615d7976d21e2393fa6adfd666722`, web tree `9169c0c0a17ee6555e43dc4b14810b2d2e7ec2c1`, BUILD_ID `m5QcOrvjUz8vVAidDKxOZ`, digest `4cbf3c8da39a34e15d59da93d76b5d6bd10987f54ef36c0c36a485f43afe3de7`. Tip documentaire local rapporté `9f18a8f2627e9b0a57b0c3305fcb26559a1e6f9a`. RECETTE :3200 / PG :5434 ; DEV préservé :3100 / PG :5433, build `bRStInNJBp4q4p6qIzcK3`. Login 200, portfolio 401, auto-session 403, WEB LIVE bloqué, comptages avant/après identiques ; OAuth complet non rejoué. Rollback `e012401f` / `KotrF7y02wbZN79HDsjAb`.
- Preuves UAT : captures et retour Morris dans la conversation (non versés à Git). Local, runtime et empreintes DB NON OBSERVÉS directement par ChatGPT. Pas de preuve cryptographique indépendante de l'identité du corps complet candidat/V2 ni de l'intégrité historique intégrale.

### 9.2 Tour 1 — révision sur StockTrack existant

Demande : « Repars de la version V1 actuellement conservée du document de conception fonctionnelle de StockTrack, sans réutiliser les propositions précédentes. Je souhaite que la référence d'un article comporte au minimum trois caractères. Modifie uniquement la règle RM-02 et le scénario REC-03 pour intégrer cette exigence et vérifier qu'une référence de deux caractères est refusée. Conserve strictement tout le reste du document à l'identique. Compare ta proposition avec la V1 et présente-moi le document révisé complet pour inspection avant conservation. »

- Nora annonce deux lignes modifiées et 46 autres identiques ; distingue résultat attendu et scénario exécuté.
- Visionneuse : PROPOSITION / Version 2 · Candidate, RM-02 et REC-03 effectivement modifiés. Documents : v1 · Courante, deux lignes initiales toujours présentes. Proposition non enregistrée, conservation à l'initiative du Pilote.
- RM-02 candidate : « Une référence d’au moins trois caractères et un libellé non vide sont obligatoires. Une même référence ne peut désigner qu’un seul article. »
- REC-03 candidat : « Tenter de créer un article sans référence, sans libellé, avec une référence déjà utilisée, puis avec la référence de deux caractères AB, inutilisée, et le libellé “Carton moyen” : chaque tentative est refusée et aucun article n’est ajouté. » (transcription du rendu, hors marqueurs Markdown).
- Aucun symptôme de concaténation ni de substitution V1 constaté dans les portions inspectées. Le reste visible est cohérent avec V1 ; comparaison intégrale corroborée au tour suivant par l'écran de différences.
- LIVE : consultation réelle projetée et comparaison documentaire annoncée dans l'activité (« 4 modifications »). Orientation plus compacte, pas de résumé du prompt répété. Deux consultations du même document affichées comme deux sources ; historique terminal visible réduit à Orientation du travail. Morris juge l'expérience améliorée et demande une réduction supplémentaire de la police du fil de discussion.
- Verdict : UAT PASS — préparation et inspection du candidat, autorité de conservation respectée.

### 9.3 Tour 2 — conservation explicite, historique et comparaison

Action : bouton « Conserver comme nouvelle version » ; message Pilote visible « Conserver comme nouvelle version la proposition documentaire préparée. ».

Captures du 26/11/2026 07:14:49 à 07:16:08 Europe/Paris :

| Contrôle | Observation | Verdict |
|---|---|---|
| Confirmation | Nora annonce révision 2 disponible ; résultat d'enregistrement v2 confirmé ; bouton de conservation désactivé, propositions expirées en consultation seule. | PASS |
| Version courante | Documents affiche v2 · Courante, visionneuse Travail version 2 (préfixe `drev_405…`). | PASS |
| RM-02 | V2 contient le minimum de trois caractères, obligation du libellé et unicité. | PASS |
| REC-03 | V2 contient l'essai AB inutilisé avec libellé valide, refus sans ajout ; trois cas antérieurs préservés. | PASS |
| Version historique | Documents affiche v1 · Historique ; RM-02 et REC-03 conservent les formulations initiales. | PASS sur contenu observé |
| Hors-périmètre | Comparateur V2 courante / V1 historique affiche exactement les lignes RM-02 et REC-03, résumé +2 lignes / −2 lignes ; passages visibles identiques ailleurs. | PASS au niveau UAT ; diff intégral brut et empreintes non vérifiés indépendamment |
| Identité documentaire | V1 et V2 accessibles via l'historique du même document StockTrack. | PASS sur parcours ; comptage global après conservation non observé |

La preuve utilisateur complète le précédent test DEV : les modifications attendues sont réellement visibles avant et après conservation, et non seulement un statut ou une égalité entre deux objets stockés. L'ancienne V1 reste accessible. Le comparateur montre deux remplacements de lignes, ce qui explique possiblement les quatre opérations de diff affichées pendant l'activité ; ne pas confondre nombre d'opérations et nombre de modifications métier.

### 9.4 Registre résiduel et suites

| ID | Statut après UAT |
|---|---|
| IT-01 | OPEN — non bloquante pour ce parcours. Amélioration jugée satisfaisante pour poursuivre ; réduire les répétitions résiduelles, distinguer sources uniques et consultations, restituer les activités utiles dans l'historique. |
| IT-02 | PASS navigateur DEV ; non rejoué par Morris sur le dernier candidat RECETTE. Réserve maintenue. |
| IT-03 | Non reproduite dans les derniers rejeux ; ne pas rouvrir sans preuve. Pas de clôture exhaustive. |
| IT-04 | Cas discriminant de tableau conversationnel à colonne écrasée non rejoué ; réserve maintenue. |
| IT-05 | Amélioration observée ; demande Morris de réduire encore localement la police du fil de discussion (titres d'activité inclus dans la proposition ChatGPT). Réserve UX. |
| IT-06 | **UAT PASS — BEHAVIOR PROVEN / clôture fonctionnelle sur le parcours StockTrack testé, acceptée par Morris.** Ne pas étendre à tous les parcours D4, à la révision multi-segments, à InterventionTrack non rejoué ou à la conservation par langage naturel non testée séparément. |

Autres finitions proposées par ChatGPT, non arbitrées en tant que nouveau lot : comparateur affichant les lignes en Markdown brut ; couleurs de diff V2 rouge/V1 vert contre-intuitives dans le sens de lecture courant ; titre documentaire contenant « V1 » alors que la version courante est v2 (distinguer titre métier et numéro de révision). À traiter de façon proportionnée, pas de refonte ni de cycle autonome imposé.

**Verdict courant : DOCUMENTARY REVISION — UAT PASS (StockTrack) / ML5 DELIVERY 1 — parcours documentaire bloquant levé sur périmètre testé, réserves reportées ; clôture globale et adoption non prononcées.** R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / NOT ADOPTED. Maintenir les P0 WEB LIVE bloqué et qualification indépendante D8 non acquise, et autres réserves CA/T/Q/PF existantes.

Suite selon la [Roadmap §Suivi courant ML5 du 25/11](../../governance/roadmap.md) : instruire le macro-lot [Allocation cognitive adaptative et FinOps](../../construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md), puis livraison 2 réalisation gouvernée/résultats, puis qualification intégrée. Le présent addendum ne constitue pas un GO de construction FinOps, ni une modification normative de la Roadmap. Aucun changement du produit, de l'environnement, PR, merge ou STABLE autorisé par ce constat.
