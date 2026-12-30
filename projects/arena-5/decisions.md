# Décisions et réserves

[Retour au projet](README.md) · Revue du 26 décembre 2026

## Décisions acquises

| Origine | Décision | Vérification prévue |
|---|---|---|
| Karim | Départs à l’heure pleine, une ou deux heures, tarif calculé heure par heure | CA-02 à CA-04 |
| Karim | Selon l’option retenue, acompte unique de 20 € et délai initial de 30 minutes | CA-03 à CA-05 |
| Pilote | Maintenir la réservation initiale jusqu’au règlement du nouvel acompte | CA-06 |
| Pilote | Annulation imputable au centre, remboursement et proposition d’autres créneaux | CA-09 et CA-14 |
| Karim | Délégation des opérations courantes, motifs obligatoires, paramètres commerciaux réservés au gérant | CA-10 et CA-13 |
| Pilote · R1 levée | Historique global accessible au gérant et au collaborateur en lecture seule. Aucun accès global client. | CA-15 à CA-17 |
| Pilote | Rappels à 48 h et 12 h, entre 8 h et 21 h. Hors plage, avancer au dernier 21 h précédent. Préférences e-mail, SMS ou les deux | CA-12 et CA-24 à CA-26. Voir aussi CA-35. |
| Pilote | Recherche par numéro et réutilisation de la fiche vérifiée. Réservation téléphonique sans compte et SMS automatiques. | CA-27 à CA-29 |
| Pilote · R4 | Option B de rapprochement validée. Rattacher le compte après vérification, avec contrôle du personnel en cas de doute. | CA-30 et CA-31 |
| Pilote · R4 | Identifiant permanent. Changement de numéro par réauthentification et SMS avec compte, ou contrôle manuel tracé sans compte. Aucun rattachement en cas de doute. | CA-32 à CA-34 |
| Pilote · R2 partielle | Acompte à distance — 30 min dès 30 min restantes, 10 min de 10 à moins de 30 min, accueil uniquement sous 10 min avec règlement intégral sur place (sans acompte distinct), puis confirmation immédiate si disponible. Proposition à soumettre à Karim. | CA-18 à CA-20 |

## Passage au cycle 03 — 25 décembre 2026

R3 et R4 levées pour la conception. Les confirmations courantes des inscrits passent par e-mail et les annulations du centre par e-mail et SMS. Le compte est exigé en autonomie uniquement. Le rapprochement vérifie le téléphone et une référence antérieure. Le personnel traite les situations ambiguës.

## Cycle 03 · Accès au planning

- DAF-01 — Regrouper planning et réservations dans un seul domaine pour préserver la simplicité du MVP.
- DAF-02 — Dans l’offre B, le client peut réserver et gérer ses réservations. Le gérant et le collaborateur utilisent le planning complet depuis la gestion, sans accès à l’espace client. Paramétrage commercial réservé au gérant.
- DAF-03 — Le pilote valide la [vue fonctionnelle globale](03-architecture-fonctionnelle/README.md) en ouverture du document. Les quatre rubriques client et cinq rubriques de gestion sont détaillées dans le tableau associé. AF-01 reste en revue.

- DAF-04 — Le pilote valide le 26 décembre 2026 la cartographie des échanges V2 locale (V8 de discussion, proposition au commit `be491b4`). Le compte est exigé uniquement pour la réservation autonome ; une fiche suffit pour la saisie par le personnel. Aucune modification du schéma ni des règles métier ; AF-01 demeure ouvert.

- DAF-05 — Le 26 décembre 2026, le pilote valide la suppression de l'encaissement sur place du bloc acompte (V3 locale / V9 de discussion). Le règlement intégral à l'accueil pour une réservation de dernière minute sur un créneau soumis à acompte est retenu comme proposition R2 à confirmer par Karim. Seuil existant inchangé : strictement moins de 10 minutes. DAF-04 conservée dans l'historique ; AF-01 reste ouvert.

## Journal · 25 décembre 2026 — Cycle 03 · Architecte fonctionnel

### Cartographie des échanges V1 — PROPOSÉE

- **Question :** comment les trois domaines partagent-ils les informations sans dupliquer les règles ni confondre les responsabilités ?
- **Antériorité :** dernière carte globale VALIDÉE par le pilote (DAF-03, commit `104ed5b`) ; dernier jet de cartographie V1, proposé avant arbitrage. Les versions antérieures sont conservées dans Git, sans renumérotation rétroactive.
- **Sources :** architecture fonctionnelle existante et [conception v0.2](02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md), notamment CA-01, CA-03, CA-05, CA-07, CA-14, CA-21 à CA-23 et CA-30 à CA-34 ; routage SFIA §6.3, principes d'ingénierie, modèle de domaine, méta-modèle, Decision Engine et Knowledge Layer, tous consultés sur le main officiel `9d714b9728afd8a0b5097a42622f162cb8a2211f` en lecture seule.
- **Options :** règles réparties entre écrans et canaux (risque d'incohérence et de doublons) ; domaines fonctionnels communs avec responsabilités explicites (réutilisation des règles, effort borné de conception). Séparation supplémentaire en applications/services distincts : non justifiée à ce stade, risque de surcoût. Aucun choix de réalisation technique.
- **Recommandation ChatGPT :** trois domaines communs au sein d'une application, avec confirmation pilotée par Planning et réservations et résultat constaté par Gestion des paiements. Informations clients distinctes des contrôles d'accès transversaux.
- **Impacts :** carte de navigation inchangée, offre A/B inchangée, critères de recette et règles déjà définis conservés. Une distinction plus claire entre réservataire et auteur d'une action, paiement constaté et réservation confirmée. Pas de preuve runtime.
- **Arbitrage :** à obtenir d'Aibō ; aucun nouveau GO Karim, aucune évolution de doctrine. R2, R5 et AF-01 restent ouverts.
- **Suite :** revoir les frontières fonctionnelles, puis traiter AF-01 et vérifier la possibilité de clore le cycle. Verdict actuel : INCOMPLETE.

## Journal · 26 décembre 2026 — Cycle 03 · Architecte fonctionnel

### Cartographie des échanges V2 — PROPOSÉE

- **Question :** rendre lisibles les échanges entre domaines et les notifications, sans transformer la carte en un parcours ou une architecture technique.
- **Antériorité :** V1 (commit GitHub `9a7c776`, reprise au HEAD `4d3b98980bb0eeccdb16e3c120a56ac1576794ff`) est REMPLACÉE comme dernier jet, sans validation ni rejet des responsabilités proposées. Dernière carte globale VALIDÉE : DAF-03. Les périmètres et les décisions acquises restent inchangés.
- **Sources :** conception v0.2 (CA-03, CA-05, CA-07, CA-12, CA-14, CA-21, CA-24 à CA-29, CA-35), architecture V1 et décisions. Main officiel `9d714b9728afd8a0b5097a42622f162cb8a2211f` consulté en lecture seule : template v2.6, guide de routage §6.3, principes d'ingénierie, modèle de domaine, méta-modèle, Decision Engine et Knowledge Layer.
- **Options :** conserver V1 avec fonctions transversales uniquement en tableau (lecture simple, échanges de notification implicites) ; ajouter Notifications aux flux métier représentés avec droits et historique en tableau (meilleure compréhension, peu de complexité documentaire). Un schéma exhaustif mêlant espaces, parcours, habilitations et flux serait surchargé.
- **Recommandation ChatGPT :** V2 avec trois domaines inchangés, échanges de notification visibles. La responsabilité de confirmer reste au planning, le paiement constate les règlements, les notifications informent. Les horaires, tarifs et conditions d'acompte restent dans Planning et réservations, paramétrables par le gérant seulement. Les flèches ne sont pas un ordre d'exécution ni un droit d'accès.
- **Impacts :** clarification du dessin et des responsabilités transversales ; carte de navigation et offre A/B inchangées ; aucune fonctionnalité ni règle métier ajoutée ; aucun choix technique, aucun test runtime. Exemple CA-03 : total 140 €, acompte 20 €, solde 120 €. Une confirmation tardive reste distincte d'un paiement effectif tardif.
- **Arbitrage :** Aibō décide sur la V2 ; aucun GO de Karim sur R2/R5. Publication de la proposition autorisée, validation de contenu non acquise. AF-01 reste ouvert, sans traitement anticipé.
- **Suite :** arbitrer la cartographie seule, puis traiter AF-01. Cycle 03 : INCOMPLETE.

### Note de lecture V2 — articulation des vues (clarification, sans arbitrage)

- **Question du pilote :** à quel moment commence la cartographie des échanges par rapport à la carte fonctionnelle globale validée ?
- **Réponse pédagogique :** la carte globale identifie les rubriques accessibles dans les deux espaces ; le parcours fonctionnel représente la succession des actions d'un utilisateur ; la cartographie des échanges représente les domaines mobilisés par ces actions et les informations échangées. Ce ne sont pas trois étapes de navigation. La cartographie n'a pas de point de départ chronologique unique : on peut solliciter un domaine indépendamment des autres.

| Domaine principalement sollicité | Rubriques de l'espace client | Rubriques de l'espace gestion |
|---|---|---|
| Planning et réservations | Réserver un terrain ; Mes réservations | Planning et réservations ; Paramétrage du centre (gérant uniquement) |
| Informations clients | Mon compte (avec Connexion et droits pour les accès) | Fiches clients |
| Gestion des paiements | Mes paiements | Encaissements et remboursements |

Exemple : depuis « Réserver un terrain », la consultation des disponibilités mobilise Planning et réservations, sans demander un encaissement. Quand le client valide sa demande, avant la confirmation effective de la réservation, le domaine utilise l'identité du réservataire ; si l'acompte est requis, il échange avec Gestion des paiements. Dès confirmation effective par le planning, Notifications informe le client avec les coordonnées autorisées. Sans acompte requis, la réservation peut être confirmée sans paiement préalable. Modifier uniquement ses coordonnées dans « Mon compte » ne nécessite pas de refaire le parcours de réservation. Les permissions, l'historique et les notifications restent transversaux ; le tableau indique le domaine principal, pas une exclusivité ni un nouveau droit.

- **Sources :** architecture fonctionnelle V2, sections 1 à 3, conception v0.2, DAF-01/02/03 ; HEAD `cf7e43af7e27e75f0c0096e376dd45e00270a169`, méthode officielle en lecture seule `9d714b9728afd8a0b5097a42622f162cb8a2211f`.
- **Impact / décision :** explication et correspondance des vues uniquement ; pas de nouvelle version du dessin, pas de modification des règles ou des droits, aucun arbitrage implicite. V2 reste PROPOSÉE. AF-01, R2 et R5 restent ouverts ; cycle INCOMPLETE.
- **Suite :** soumettre V2 à l'arbitrage du pilote avant AF-01.

### Cartographie des échanges V3 — PROPOSÉE

- **Question / challenge du pilote :** rendre intuitive la jonction entre la première vue globale, le parcours et la cartographie des échanges ; matérialiser les rubriques d'entrée sur le dessin.
- **Antériorité :** V2 (`cf7e43a`), note de lecture au HEAD `4d38bb934b8816145335f5d115f6edca9ff994e7`. V2 REMPLACÉE comme dernier jet, sans décision de fond ; DAF-03 reste VALIDÉE.
- **Sources :** architecture sections 1–3, note de lecture V2, conception v0.2 (CA-01, CA-03, CA-27 à CA-29), DAF-01/02/03 ; main `9d714b9728afd8a0b5097a42622f162cb8a2211f` (template v2.6, routage §6.3, principes d'ingénierie, modèle de domaine, méta-modèle, Decision Engine, Knowledge Layer).
- **Options :** texte de jonction seul (minimal mais dépend de la lecture de la légende) ; deux entrées nommées sur le diagramme avec une phrase explicite (recommandé) ; intégrer toutes les rubriques (écarté pour lisibilité). Les pointillés indiquent « utilise », les traits pleins les échanges d'informations. Ni nouvelle navigation, ni ordre chronologique imposé.
- **Recommandation :** relier les deux rubriques de réservation existantes au domaine Planning et réservations commun. Le parcours de § 2 détaille le cheminement du client à partir de sa rubrique ; § 3 explicite les flux. Les autres rubriques restent décrites dans leur propre vue, avec leur domaine principal dans la note de lecture.
- **Impacts :** modification de représentation uniquement ; carte globale, parcours, échanges V2, règles, responsabilités, droits et périmètre A/B inchangés. Aucun choix technique, aucun test applicatif.
- **Arbitrage :** à obtenir d'Aibō ; publication autorisée, contenu non validé. AF-01, R2 et R5 inchangés ; cycle 03 INCOMPLETE.
- **Suite :** arbitrer V3, puis examiner AF-01.

### Cartographie des échanges V4 — PROPOSÉE

- **Question / consigne du pilote :** conserver la même convention de lecture d'une carte à l'autre, espace client à gauche et gestion à droite ; ordonner les points d'entrée.
- **Antériorité :** V3 (`5b0cc0f7c458b57e22ad270e3072489b5babc1da`) REMPLACÉE comme dernier jet, sans décision de fond ; DAF-03 reste VALIDÉE.
- **Sources :** architecture sections 1–3, V3 et convention visuelle bleu/vert de la carte globale ; main `9d714b9728afd8a0b5097a42622f162cb8a2211f` (template v2.6, routage §6.3, principes d'ingénierie, modèle de domaine, méta-modèle, Decision Engine, Knowledge Layer).
- **Options :** ordre implicite des deux nœuds (peu maîtrisable par le moteur de rendu) ; bandeau d'entrée avec direction gauche-droite explicite et jonction commune (recommandé). Les deux rubriques conservent leurs couleurs ; le lien pointillé descend vers le planning commun. Le lien invisible du diagramme contraint uniquement l'agencement, sans relation fonctionnelle entre les espaces.
- **Arbitrage :** orientation gauche-droite demandée explicitement par Aibō. La V4 reste PROPOSÉE pour validation de l'ensemble de la cartographie. Carte globale et parcours inchangés ; aucune nouvelle fonctionnalité, aucun changement de domaine, droits ou règles. Contrôle documentaire du schéma, pas de preuve du rendu visuel GitHub ni de test applicatif.
- **Réserves et suite :** AF-01, R2 et R5 inchangés ; arbitrer V4, puis examiner AF-01. Cycle 03 INCOMPLETE.

### Cartographie des échanges V5 — PROPOSÉE

- **Question / challenge du pilote :** supprimer les mentions redondantes et conserver seulement les points d'entrée, les fonctions et la nature des informations échangées.
- **Antériorité :** V4 (`62d14d591f713a3a7ef78042c3abdcab81f260b5`) REMPLACÉE comme dernier jet. Convention client à gauche / gestion à droite conservée ; DAF-03 reste VALIDÉE.
- **Sources :** architecture V4, note de lecture V2, décisions DAF-01/02/03 ; main `9d714b9728afd8a0b5097a42622f162cb8a2211f` (template v2.6, routage §6.3, principes d'ingénierie, modèle de domaine, méta-modèle, Decision Engine, Knowledge Layer). Principe : privilégier la solution et la représentation utiles les plus simples.
- **Options :** V4 explicite au prix de redites ; V5 conserver six nœuds utiles et les mêmes flux, retirer les qualificatifs « domaine commun », « même planning », « fonction transversale » et réduire les libellés. Supprimer des échanges métier nécessaires serait une perte d'information : non recommandé.
- **Recommandation :** V5 ; les détails des montants dus, instructions de remboursement, échéances et heure effective du paiement restent dans le tableau de responsabilités. Aucun besoin de répéter dans le dessin ce que le rapprochement des rubriques et la légende montrent déjà.
- **Impacts :** représentation et rédaction épurées ; carte globale, parcours, domaines, flux, règles métier, habilitations et périmètre A/B inchangés. Conserver le même bandeau d'entrée gauche-droite. Contrôle documentaire uniquement, rendu GitHub à vérifier visuellement.
- **Arbitrage :** à obtenir d'Aibō ; publication autorisée, contenu non validé. AF-01, R2 et R5 inchangés ; cycle 03 INCOMPLETE. Après validation de la cartographie, examiner AF-01.

### Cartographie des échanges V6 — PROPOSÉE

- **Question / challenge du pilote :** la représentation V5 satisfait-elle les critères de cohérence, simplicité et continuité avec la carte globale ?
- **Antériorité :** V5 (`40a2e8e5c5c2368497f61d896a6bb6b7348cac68`) conservée à l'identique pour le dessin des échanges de réservation, REMPLACÉE comme dernière version du livrable seulement. DAF-03 reste VALIDÉE.
- **Constat :** la V5 satisfait le critère de simplicité du schéma et conserve les termes, couleurs et points d'entrée de la réservation ; elle ne permet pas, seule, de retrouver les neuf rubriques de la carte globale. Elle est une vue de réservation, pas une représentation exhaustive de toutes les opérations. La correspondance existait dans la note de lecture V2 du journal ; elle manquait dans le livrable d'architecture lui-même pour l'historique et la lecture directe des deux espaces.
- **Sources :** architecture sections 1–3, note de lecture V2, décisions DAF-01/02/03 ; main `9d714b9728afd8a0b5097a42622f162cb8a2211f` (template v2.6, routage §6.3, principes d'ingénierie, modèle de domaine, méta-modèle, Decision Engine, Knowledge Layer).
- **Options :** V5 seule (lisible mais couverture implicite hors réservation) ; ajouter toutes les rubriques et leurs flux au dessin (risque de surcharge et confusion des vues) ; reprendre la correspondance des rubriques dans un tableau court et conserver le dessin de réservation (recommandé). Préciser le périmètre illustré.
- **Proposition :** V6 avec correspondance des neuf rubriques par fonction principale, dans l'architecture avant le dessin V5. Mon compte inclut Connexion et droits pour les accès ; gérant seul pour Paramétrage ; Historique en lecture seule côté gestion ; Notifications transversales. Aucun droit ou parcours nouveau.
- **Impacts :** contrôle de couverture documentaire exhaustif des rubriques (4 client, 5 gestion), sans prétendre représenter tous les scénarios d'échange. Dessin et flux V5, carte globale, parcours, règles et périmètre A/B inchangés. Aucun choix technique ni test applicatif ; rendu GitHub non vérifié visuellement.
- **Arbitrage :** Aibō décide sur V6 ; aucune validation implicite. AF-01, R2 et R5 inchangés ; cycle 03 INCOMPLETE. Après validation de la cartographie, examiner AF-01.

### Consigne de lecture descendante — clarification à confirmer

- **Demande du pilote :** les deux points d'entrée et eux seuls en haut (client à gauche, gestion à droite) ; échanges de haut en bas dans l'ordre des actions de réservation, avec continuité.
- **Constat :** la V6 montre les connexions entre domaines mais le moteur de disposition peut placer un domaine source, notamment Informations clients, à côté du bandeau d'entrée. Elle ne représente pas une progression chronologique.
- **Reformulation ChatGPT :** une lecture de la réservation depuis les deux rubriques vers le planning ; vérifier les disponibilités et identifier le réservataire pour enregistrer la demande ; solliciter les paiements si un acompte est requis ; appliquer le résultat à la confirmation par le planning ; notifier le client. Sans acompte, confirmation sans paiement préalable. En cas d'échec ou d'expiration, pas de fausse confirmation. Les informations échangées doivent être explicites. Le dessin ne doit pas obliger le lecteur à commencer par un nœud isolé à côté des deux rubriques.
- **Point de méthode :** une vue des échanges ordonnée par le scénario de réservation, et non une cartographie statique universelle ni une duplication du parcours utilisateur détaillé. Conserver la correspondance des neuf rubriques, la terminologie et les règles. Préférer une lecture descendante simple à une accumulation de flèches.
- **Sources :** architecture sections 1–3 et V6 au HEAD `11e66ccd485f1cb0d13fac527045191937359620`, décisions DAF-01/02/03 ; main `9d714b9728afd8a0b5097a42622f162cb8a2211f` (template v2.6, guide de routage §6.3, principes et références applicables).
- **Statut :** consigne du pilote enregistrée, reformulation à confirmer avant la prochaine représentation. V6 reste PROPOSÉE, pas de modification du dessin ni de validation métier. AF-01, R2 et R5 inchangés. Cycle INCOMPLETE.

### Cartographie des échanges V7 — PROPOSÉE

- **Question / consigne du pilote :** les deux rubriques client et gestion seules en haut, puis les échanges dans l'ordre des actions de réservation. GO du pilote à la reformulation de la note précédente ; autorisation de produire la V7, pas de validation du nouveau dessin.
- **Antériorité :** V6 (`11e66cc`) et clarification au HEAD `2935c6e9be3425bd2e00132e25130cddc14edb38`. V6 REMPLACÉE comme dernier jet ; sa vue statique reste accessible dans Git. DAF-03 reste VALIDÉE.
- **Sources :** architecture sections 1–3, note de lecture descendante, conception v0.2 (CA-01, CA-03, CA-04, CA-05, CA-21, CA-27/28), DAF-01/02/03 ; main `9d714b9728afd8a0b5097a42622f162cb8a2211f` (template v2.6, routage §6.3, principes d'ingénierie, modèle de domaine, méta-modèle, Decision Engine, Knowledge Layer).
- **Options :** conserver la vue statique V6 (flux complets, ordre d'action peu lisible) ; représenter les échanges de la réservation qui aboutit par étapes descendantes, avec branche sans acompte (recommandé). Ne pas dupliquer toute la navigation, tous les cas de recette ou les exceptions déjà documentées.
- **Proposition :** V7, deux entrées en tête qui convergent vers le planning ; disponibilité et tarif, identification, enregistrement et retenue si nécessaire, acompte conditionnel, confirmation par le planning, notification. Les blocs Planning répétés désignent des actions du même domaine. Les coordonnées nécessaires à la notification et les échanges financiers de remboursement restent décrits dans les responsabilités et règles, sans créer de flèche qui court-circuite la confirmation.
- **Impacts :** représentation ordonnée d'un scénario qui aboutit, sans prétendre couvrir tous les échanges ni toutes les exceptions dans un seul dessin. Correspondance des neuf rubriques et carte globale conservées, parcours et règles inchangés ; aucune nouvelle fonctionnalité ou architecture technique. La branche sans acompte reste visible. Aucun test applicatif ; rendu GitHub à vérifier visuellement.
- **Arbitrage :** Aibō décide sur le dessin V7 ; AF-01, R2 et R5 inchangés ; cycle 03 INCOMPLETE. Après validation de la cartographie, examiner AF-01.

## Journal · 26 décembre 2026 — Cycle 03 · Architecte fonctionnel — reprise locale (historique)

### Cartographie des échanges V2 locale (V8 de discussion) — PROPOSÉE

- **Question :** distinguer les accès propres au client et à la gestion, et les véritables échanges communs, dans l'ordre des actions. Le pilote relève que « Informations clients » ne doit pas laisser croire à une rubrique partagée.
- **Antériorité :** carte globale DAF-03 VALIDÉE (`104ed5b`), cartographie V1 locale (`e90462a`) remplacée par ce jet, sans réécriture ni reconstruction des versions intermédiaires. V8 est le numéro de discussion ; le Git local ne contient pas les jets distants V2–V7. Le V7 distant (`8ee5a37`) est uniquement une référence de lecture, sans écriture ni synchronisation.
- **Sources :** carte globale § 1, conception v0.2 § 3, 5 et 6 (CA-01, CA-03, CA-11, CA-18 à CA-21, CA-27 à CA-34), [décisions acquises](#décisions-acquises) et références SFIA v2.6 consultées en lecture seule sur le main officiel `9d714b9`. Base locale `e90462a`, branche locale main.
- **Options :** bloc générique d'informations clients (ambiguïté d'accès) ; deux colonnes distinguant compte connecté et fiches clients, puis regroupement des contrôles communs (recommandé). Deux plannings distincts écartés : contradiction avec DAF-01.
- **Recommandation ChatGPT :** conserver les deux entrées de la carte globale, les disponibilités et le prix communs, les fiches uniquement côté gestion, le compte connecté côté client, les modalités d'acompte selon le canal et une confirmation unique. Le paramétrage commercial reste réservé au gérant.
- **Impacts :** représentation et nom de responsabilité clarifiés ; carte globale, droits, critères métier, offre A/B, modalités de paiement et périmètre inchangés. Aucun choix technique, aucun test runtime. La proposition ne vaut pas validation du pilote ni décision de Karim.
- **Réserves :** R2 et R5 à présenter à Karim ; AF-01 à examiner après arbitrage de la cartographie. Verdict INCOMPLETE. Prochain pas : demander au pilote si la vue des échanges est désormais lisible et fidèle à DAF-03.

### Validation de la cartographie V2 locale (V8 de discussion) — VALIDÉE

- **Question :** dernier contrôle de cohérence et de lisibilité ; distinguer compte client obligatoire en autonomie, fiche client avec ou sans compte pour la gestion, et acompte conditionnel selon les règles métier.
- **Sources :** carte globale DAF-03, schéma V2 au commit `be491b4`, conception v0.2 § 1, 3, 4 et 6 ; template canonique et routage SFIA v2.6 consultés en lecture seule à la ref officielle `9d714b9`.
- **Options :** enrichir le schéma (redondance avec les règles et le parcours) ou le conserver et expliciter les conditions dans le texte associé. Recommandation ChatGPT : conserver le schéma, sans ajout fonctionnel.
- **Décision :** Aibō, pilote de l'exercice, approuve la cartographie et autorise sa validation si aucune autre modification n'est nécessaire. Revue sans modification structurelle requise ; validation DAF-04 enregistrée. La précision textuelle rappelle une règle déjà définie, pas un nouvel arbitrage métier.
- **Impacts et preuve :** schémas Mermaid inchangés, carte globale et parcours intacts, droits et critères métier inchangés ; validation documentaire. Aucun test runtime ni rendu visuel vérifié.
- **Réserves et suite :** traiter AF-01 (gestion d'un déplacement partiellement superposé) avant la clôture du cycle 03 ; R2/R5 restent à présenter à Karim. Verdict du cycle INCOMPLETE. Aucun GO sur un autre livrable, aucune publication distante.

### Clarification de l'encaissement sur place — PROPOSÉE, liée à R2

- **Question du pilote :** pourquoi l'encaissement sur place figure-t-il dans « Paiement de l'acompte » du schéma validé V2 (V8 de discussion) ?
- **Sources :** DAF-04 (commit `dc27f48`), conception v0.2 § 4 et CA-18 à CA-20, R2 ; SFIA v2.6, template et routage consultés lors de la validation à la ref officielle `9d714b9`.
- **Constat :** R2 prévoit, pour un créneau soumis à acompte, une réservation exclusivement à l'accueil à moins de 10 minutes du début (CA-20), encaissement immédiat si disponible et confirmation sans retenue à distance. Le texte ne spécifie pas si l'encaissement doit être de 20 € ou du total. Un acompte payé à l'accueil pour une réservation future serait un autre cas possible mais n'a pas été explicitement arbitré.
- **Options :** conserver la mention générique, au risque de confondre acompte et paiement du match ; distinguer l'acompte à distance du règlement immédiat de dernière minute (recommandé par ChatGPT). Pour le second cas, proposer le règlement intégral sur place, à soumettre au pilote puis à Karim au titre de R2. Aucun nouveau choix métier adopté.
- **Impacts :** éventuelle clarification du bloc acompte dans la cartographie et, si arbitrage métier, de CA-20 et du parcours ; aucun changement apporté au schéma validé ni aux critères à ce stade. Pas de nouvelle fonctionnalité ni d'impact technique décidé.
- **Réserves et suite :** demander l'arbitrage du pilote sur cette distinction ; conserver R2/R5 à présenter à Karim et AF-01 à examiner. DAF-04 reste valide dans sa portée, cycle INCOMPLETE.

### Cartographie V3 locale (V9 de discussion) — VALIDÉE par le pilote, R2 en attente Karim

- **Question :** distinguer un acompte à distance du règlement immédiat lorsque les joueurs sont déjà présents.
- **Antériorité :** V2 locale / V8 de discussion validée (`dc27f48`), clarification proposée (`f2324b5`). Carte globale DAF-03 inchangée.
- **Sources :** DAF-04, conception v0.2 § 4 et cas CA-18 à CA-20, R2 ; question et décision explicite du pilote ; template et routage SFIA v2.6 consultés lors de la validation, ref officielle `9d714b9`.
- **Options et décision :** conserver l'encaissement sur place comme acompte (écarté pour ce cas), ou limiter le bloc d'acompte aux paiements à distance et traiter le règlement intégral de dernière minute à part (recommandation ChatGPT approuvée par Aibō). Aucun acompte distinct pour l'exception de dernière minute. Le seuil R2 reste strictement inférieur à 10 minutes ; à 10 minutes exactement, la règle de délai CA-19 reste applicable. Un encaissement sur place ordinaire ou le solde d'une réservation n'est pas supprimé.
- **Impacts :** libellé côté gestion du schéma modifié ; exception précisée dans les règles et CA-20 ; index et R2 mis à jour. Pas d'autre modification des schémas, droits, planning, autres critères ni périmètre A/B. R2 demeure une proposition commerciale à faire confirmer par Karim. Aucune hypothèse de nouveau moyen de paiement.
- **Suite :** AF-01 à examiner avant clôture du cycle ; R2/R5 à soumettre à Karim. Verdict cycle INCOMPLETE. Revue documentaire et contrôle du diff uniquement, pas de test runtime ni preuve visuelle.

### Convention de versionnement des prochains livrables — PROPOSÉE

- **Question du pilote :** les corrections mineures ne devraient pas déclencher systématiquement une nouvelle version majeure ; pouvoir distinguer les jets successifs des jalons validés.
- **Sources :** instruction de documentation continue d'AGENTS.md § 3 ; historique Git local jusqu'au commit `3c05e12`, cartographie V3 locale / V9 de discussion validée (DAF-05).
- **Options :** incrément majeur pour chaque jet (simple mais peu discriminant) ; version majeure.mineure et statut séparé (recommandé). Pour un nouveau livrable : v0.1, v0.2… pour les jets avant première validation ; v1.0 pour la première version validée ; v1.1 pour une amélioration mineure validée ; v2.0 uniquement pour une évolution importante validée. Si plusieurs jets d'une révision après validation, identifier le statut et le numéro de jet (par ex. v1.1-b1, v1.1-b2) ; chaque jet conserve son commit distinct.
- **Impacts :** convention locale de lisibilité, chemins stables, statuts explicites ; aucun changement de la doctrine SFIA ni renumérotation rétroactive ou réécriture de Git. Aucun changement de contenu de la cartographie demandée en aperçu.
- **Suite :** arbitrage d'Aibō pour appliquer la convention aux prochains livrables ; AF-01 reste à examiner. R2/R5 à présenter à Karim. Verdict cycle INCOMPLETE.

### Validation de la convention de versionnement — VALIDÉE

- **Décision DEX-01 :** le 26 décembre 2026, Aibō approuve la convention proposée au commit `c90ff89` pour les prochains livrables d'Arena 5. Les jets avant première validation portent v0.1, v0.2… ; première version validée v1.0, révision mineure validée v1.1, évolution majeure validée v2.0 ; jets intermédiaires identifiables (v1.1-b1, v1.1-b2…) et commit distinct. Les statuts restent explicites.
- **Portée :** convention locale de l'exercice uniquement, sans changement du contenu de la proposition, sans renumérotation ni réécriture du passé, sans modification de la méthode officielle SFIA.
- **Suite :** appliquer la convention aux nouveaux livrables, reprendre avec AF-01. R2/R5 restent à présenter à Karim ; cycle INCOMPLETE.

### Continuité du versionnement dans les instructions de mentorat — PROPOSÉE

- **Question :** étendre la convention DEX-01 aux instructions de mentorat pour retrouver la même discipline documentaire lors d'une reprise ou d'un changement de branche/conversation.
- **Sources :** AGENTS.md §3 points 1, 2, 4 et 6 ; DEX-01 validée au commit `7ca6ae1`.
- **Options :** conserver uniquement la décision locale (risque d'oubli hors contexte Arena 5), ou proposer un ajustement ciblé des instructions de mentorat (recommandé) : versions v0.x avant première validation, v1.0 puis v1.x pour les révisions mineures validées, v2.0 pour une évolution importante validée ; identifier les jets de révision et commit distinct ; à la reprise vérifier dépôt, branche et HEAD, retrouver dernier jet et dernière version validée avec leurs commits, signaler les divergences et ne pas reconstruire l'historique.
- **Portée :** proposition d'instruction réutilisable, pas une promotion de doctrine ni une modification de la méthode officielle. AGENTS.md et instructions ChatGPT générales restent inchangés. Aucun changement de branche, fusion ou publication.
- **Suite :** soumettre le texte à l'autorité compétente pour les instructions transverses ; DEX-01 continue de s'appliquer localement. AF-01 reste à examiner. R2/R5 Karim ; cycle INCOMPLETE.

### Instructions de mentorat V1.1 — Texte préparé sur demande du pilote

- **Demande :** intégrer DEX-01 et la continuité de reprise au texte fourni par Aibō, maximum 8 000 caractères, en préservant les garde-fous.
- **Sources :** DEX-01 (`7ca6ae1`), proposition de continuité (`1a1c9e4`), instructions de mentorat V1 fournies et AGENTS.md en lecture seule.
- **Décision :** Aibō autorise la rédaction du texte consolidé ; ChatGPT prépare la V1.1 de mentorat (7 714 caractères). Section 3 adaptée, quelques formulations raccourcies sans modification recherchée des garde-fous. Historique proportionné, commits distincts, reprise inter-conversation/branche et contrôle des divergences explicités.
- **Livraison et portée :** texte complet fourni dans la réponse et le review pack local, prêt à être collé dans les instructions de projet par le pilote. Aucun changement appliqué à AGENTS.md, à la configuration ChatGPT ou à la méthode officielle ; pas de publication. DEX-01 reste applicable aux exercices Arena 5.
- **Suite :** reprendre AF-01 après configuration par le pilote ; R2/R5 Karim ; cycle INCOMPLETE.

### 26 décembre 2026 — Mentorat V1.1 en cours de rédaction · PROPOSÉ

- Cycle 03, pilotage de l’exercice. Aibō demande de reprendre DEX-01 et les contrôles de reprise dans le texte fourni, sous 8 000 caractères. Sources consultées en lecture seule, AGENTS.md V1, DEX-01 (`7ca6ae1`), proposition `1a1c9e4` et préparation `c5b3aa4`.
- Le brouillon précédent annonçait une livraison restée inachevée dans la conversation. Le jet V1.1-b2 remplace ce brouillon pour la copie manuelle. Texte contrôlé de 7 777 caractères. La V1 locale reste en place. Ni modification des réglages ChatGPT ni changement de doctrine.
- Pour distinguer un brouillon d’une validation, les points 2 et 6 de la section 3 reprennent les dispositions suivantes.

> 2. Applique DEX-01 aux prochains livrables. V0.1, V0.2… pour les jets initiaux, V1.0 à la première validation, V1.x pour les révisions mineures validées, V2.0 pour une évolution majeure validée. Identifie les brouillons de révision (V1.1-b1, V1.1-b2…). Un commit local par jet, variante ou correction, à chemin stable. Ne réécris ni ne renumérote l’historique. Si seul un constat change, versionne le journal.

> 6. À toute reprise, même après changement de conversation ou de branche, vérifie dépôt, branche et HEAD. Retrouve dans Git le dernier jet et la dernière version validée avec leurs commits respectifs, les décisions, les réserves et la prochaine étape. Signale toute divergence avant de poursuivre. N’invente jamais l’historique. En sortie de cycle, consolide acquis, écarts, preuves, réserves et décisions attendues.

- Le texte proposé maintient les exercices en local. Pas de publication ni de renumérotation. Le cycle reste ouvert, AF-01 à examiner et R2/R5 à présenter à Karim.

### 26 décembre 2026 — Instructions de mentorat V1.1 · VALIDÉES et reprise AF-01

- **Décision du pilote :** Aibō confirme avoir validé et intégré les instructions V1.1 dans les instructions de projet ChatGPT fournies en conversation. La décision couvre le mentorat et la convention de versionnement/reprise ; elle ne modifie ni SFIA v2.6, ni les doctrines Studio, ni les fichiers d'instructions officiels. Le fichier AGENTS.md local reste titré V1 ; il n'a pas été modifié. L'intégration côté configuration est déclarée par le pilote, sans inspection indépendante.
- **État de reprise :** dépôt SFIA local, branche main, HEAD de départ `1a2a6f8`. Cadrage, modèle conceptuel, carte globale DAF-03, cartographie des échanges DAF-05 (V3 locale / V9 de discussion) et DEX-01 validés dans leur portée. R2 et R5 restent à arbitrer par Karim. Cycle 03, rôle d'architecte fonctionnel, Standard, INCOMPLETE.
- **Sources :** index et décisions locaux, architecture fonctionnelle § Périmètres et revue, conception v0.2 § 4 et CA-06/22/23, DEX-01 (`7ca6ae1`) ; template et routage SFIA v2.6 relus en lecture seule à la ref officielle `9d714b9`.
- **AF-01, question de reprise :** pour un déplacement autorisé de 17 h–19 h à 18 h–20 h sur le même terrain, comment gérer les disponibilités sans considérer la propre réservation comme un conflit et sans perdre le créneau initial ? Le cas suppose les autres conditions de déplacement satisfaites.
- **Options et recommandation déjà proposée :** rejeter la demande à cause du chevauchement avec elle-même (blocage injustifié) ; libérer d'abord toute la réservation initiale (risque de perte) ; conserver l'occupation commune, vérifier et réserver uniquement l'heure supplémentaire, libérer l'heure abandonnée après succès (recommandation à challenger). Si la nouvelle heure n'est pas disponible ou si le déplacement échoue, l'intégralité de la réservation initiale reste protégée.
- **Impacts, réserves et suite :** reprendre l'exercice avec Aibō sur AF-01 avant validation du cycle. Aucun nouvel arbitrage métier, aucun changement de schéma/critère, aucun mandat technique. R2/R5 Karim inchangés.

### AF-01 · V0.1 · PROPOSÉ — Reformulation de la disponibilité

- **Question / retour du pilote :** la question précédente était mal posée ; un déplacement est autorisé si le créneau demandé est disponible et impossible s'il ne l'est pas, sous réserve des conditions de déplacement déjà convenues. Principe confirmé par Aibō. Le risque de perte de l'ancienne réservation est déjà couvert par les règles de maintien.
- **Sources :** AF-01 existant, conception v0.2 § 4 et CA-06/22/23, reprise `166a2b6`, DAF-01/03/05. Template et routage SFIA v2.6 consultés lors de la reprise à la ref officielle `9d714b9`.
- **Options / recommandation :** conserver le cas de chevauchement uniquement pour préciser la disponibilité : dans le déplacement 17 h–19 h vers 18 h–20 h sur le même terrain, l'heure commune est déjà attribuée à la réservation déplacée, donc ne la bloque pas ; seule 19 h–20 h doit être libre. Si celle-ci est indisponible, aucune modification ; si elle est libre et le déplacement confirmé, libérer 17 h–18 h. Une autre réservation ou un blocage reste un conflit. Rejeter le chevauchement avec soi-même ou libérer prématurément l'initial serait incohérent.
- **Impacts :** clarification AF-01 V0.1 dans le livrable d'architecture, sans modifier la carte globale, les schémas validés, la conception v0.2 ni les critères existants. La disponibilité est un préalable ; les règles de paiement, de délai et de maintien de l'initial restent valides. Aucune nouvelle exigence commerciale, pas de choix d'architecture technique.
- **Suite :** soumettre cette formulation précise à Aibō ; vérifier la cohérence du cycle 03 après validation d'AF-01. R2/R5 Karim inchangés. Statut du cycle INCOMPLETE.

### AF-01 · V1.0 · VALIDÉE — Décision DAF-06

- **Décision du pilote :** Aibō approuve la formulation V0.1 en poursuivant après sa présentation ; accord interprété comme validation de la précision AF-01 et non de la clôture du cycle 03. V0.1 (`22692a5`) reste historisée. Une réservation à déplacer ne constitue pas un conflit avec sa propre occupation ; autres réservations/blocages continuent à empêcher le déplacement. Le créneau initial reste protégé si le déplacement n'aboutit pas.
- **Sources :** formulation AF-01 V0.1, conception v0.2 §4/CA-06/22/23, DAF-01/03/05. Aucun nouvel arbitrage métier demandé à Karim.
- **Impacts :** version V1.0 validée, clarification reprise dans la conception et nouveau CA-37 (cas de recette rédigé, non exécuté). Versions historiques, chemin stable, modèle, droits, schémas validés et conditions commerciales inchangés.

### Revue de sortie cycle 03 · PROPOSÉE

- **Question :** les livrables d'architecture fonctionnelle sont-ils suffisants pour avancer vers l'UX/UI malgré les réserves commerciales ?
- **Sources :** conception v0.2 révisée R2/AF-01, carte globale DAF-03, cartographie des échanges DAF-05, DAF-06 ; template canonique §4.1 et guide de routage §6.3/6.5 relus sur la ref officielle `9d714b9` ; Engineering Principles, Domain Model, Meta-Model, Decision Engine, Knowledge Layer consultés à cette ref. Carte synthétique CKC consultée à titre candidat, non baseline ; aucun contrat détaillé cycle 03 revendiqué.
- **Options :** clôturer sans réserves (écarté : R2/R5 Karim en attente), maintenir le cycle ouvert jusqu'aux arbitrages commerciaux (inutile si l'UX/UI reste conditionnel), clôturer l'architecture fonctionnelle avec réserves (recommandé par ChatGPT). Cadrage, rôle, parcours, usages, objets métier, flux, règles, responsabilités et critères de recette sont documentés dans les livrables existants ; aucune preuve d'implémentation.
- **Évaluation mentor :** Aibō a corrigé les frontières des accès et les ambiguïtés de représentation, isolé l'acompte à distance du paiement sur place et recentré AF-01 sur la disponibilité. Point à consolider : distinguer, dans les livrables, les décisions métier, leurs conséquences fonctionnelles et les critères de vérification. Pas de niveau de compétence attribué.
- **Recommandation :** FUNCTIONAL ARCHITECTURE COMPLETE WITH RESERVES. R2 (conditions de l'acompte à distance, dont règlement immédiat sous 10 min) et R5 (offres A/B et option d'acompte) restent à arbitrer par Karim. Le verdict demeure INCOMPLETE avant décision explicite de clôture par Aibō.
- **Suite si accord :** cycle 04 UX/UI (template §4.1, guide §6.5). Préparer les parcours et écrans clés pour le petit centre, respecter une application à deux espaces et les options commerciales en suspens ; ne figer aucun choix technique. Cycle 04 non ouvert à ce stade.

## À décider ou à confirmer

- **R2 — Paiements.** Confirmer les délais et le règlement intégral sur place à moins de 10 minutes avec Karim (DAF-05, CA-20). Le pilote a retenu une seule modification en attente par réservation et le remboursement automatique des versements effectués après expiration, sans réactivation. Voir CA-21 à CA-23.
- **R5 — Offre.** Comparer les coûts initiaux et récurrents des scénarios, isoler les acomptes et faire arbitrer Karim.

La [spécification v0.2](02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md) détaille les cas de recette. Le [découpage fonctionnel](03-architecture-fonctionnelle/README.md) est en revue. Aucune décision technique ni réalisation engagée.

## Publication sur GitHub

**25 décembre 2026 — transfert documentaire / Standard — VALIDÉ (autorisation de publication uniquement).** Sur demande explicite du pilote, suivie de son GO après rappel du caractère public du dépôt et du gate Morris, l'exercice est transféré vers `mcleland147/sfia-workspace`, branche `docs/arena-5`, sous `projects/arena-5/`. La branche est dédiée et ne constitue pas un merge dans `main`. Aucun changement de statut métier ou de doctrine. Le transfert remplace le maintien du Git local comme source active.

- **Options :** conserver uniquement le local (historique non accessible sur GitHub), publier seulement le dernier état (perte de consultation distante des jets antérieurs), ou rejouer les 13 commits existants dans leur ordre réel. Le pilote a retenu GitHub ; le transfert conserve les jets historiques pour répondre à la traçabilité demandée. Aucun jet fictif n'a été reconstitué.
- **Sources :** `main` officiel au commit `9d714b9728afd8a0b5097a42622f162cb8a2211f`, template canonique v2.6, guide de routage, règles et garde-fous, `projects/README.md` (dossier normalement dédié aux projets réels ; exception limitée à cet exercice fictif) ; état local source `e90462a2009ca86a29f8330f6d463df5f481e34d`. L'historique transféré ne couvre que les 13 commits Arena 5 réellement présents. Les six fichiers de l'état importé ont été comparés intégralement avec les sources locales avant la mise à jour des mentions de référentiel ; chaque commit a été contrôlé pour son périmètre de fichiers.
- **Contrat documentaire de suivi :** écriture limitée au dossier Arena 5 sur cette branche. Conserver un chemin stable par document et la distinction dernier jet/dernière version validée ; journal à chaque évolution ; lecture préalable de Git. Aucun autre projet, outil, doctrine, code, PR, fusion ou synchronisation Notion/CMP. Les jetons, données personnelles et éléments confidentiels sont exclus de ce dépôt public.
- **Prochaine étape :** reprendre l'arbitrage de la cartographie V1 (dernier jet PROPOSÉ), puis AF-01. La carte globale DAF-03 reste VALIDÉE ; R2/R5 sont toujours à soumettre à Karim (simulation). Cycle 03 : INCOMPLETE. Ce transfert n'est ni une validation applicative ni une promotion de baseline.

### Correspondance des commits historiques

Les identifiants locaux sont conservés comme références historiques. Les dates indiquées sont celles des commits de départ (heure de Paris), les commits GitHub ayant été créés lors du transfert.

| Commit local source | Commit GitHub rejoué | Date et heure source |
|---|---|---|
| `3102587` | [`39a8ff5`](https://github.com/mcleland147/sfia-workspace/commit/39a8ff5b92c72612358ccc5837559f9e0489c0d3) | 2026-12-24T18:49:23+01:00 |
| `1586ccf` | [`7d5d20e`](https://github.com/mcleland147/sfia-workspace/commit/7d5d20e777e41af363d8b41f42639f30795ad7c0) | 2026-12-24T21:58:59+01:00 |
| `e13cd23` | [`6947a76`](https://github.com/mcleland147/sfia-workspace/commit/6947a764548b55a6b07f1ac69be4f71f77f72d08) | 2026-12-24T22:16:46+01:00 |
| `3c1e4e5` | [`dc6e829`](https://github.com/mcleland147/sfia-workspace/commit/dc6e829a746f42e13e51e6a00dc786539b00db57) | 2026-12-24T22:17:30+01:00 |
| `ce76b6e` | [`6d29f76`](https://github.com/mcleland147/sfia-workspace/commit/6d29f76964b7b1223b5304b5044cce97481ac072) | 2026-12-24T22:31:16+01:00 |
| `1c3857c` | [`2f637c5`](https://github.com/mcleland147/sfia-workspace/commit/2f637c5bb1f85d7e0252197ec3be990d2b259e7e) | 2026-12-25T14:47:58+01:00 |
| `17871d8` | [`ebb785d`](https://github.com/mcleland147/sfia-workspace/commit/ebb785dc0b1ae38b0a2dd2827c299a2e3c7367e4) | 2026-12-25T15:14:11+01:00 |
| `b7f4af2` | [`f8dcde6`](https://github.com/mcleland147/sfia-workspace/commit/f8dcde690dfd71153473848b17b6e9770222ffb8) | 2026-12-25T15:17:32+01:00 |
| `72ed6c2` | [`1e6ea79`](https://github.com/mcleland147/sfia-workspace/commit/1e6ea79819f93fccef003d851f42d2a0cf795e13) | 2026-12-25T15:22:18+01:00 |
| `1c1aeb3` | [`31177e5`](https://github.com/mcleland147/sfia-workspace/commit/31177e5a5e97f2fb85a48dfe12b15b6e0085059b) | 2026-12-25T16:28:29+01:00 |
| `ee3517f` | [`f3407c8`](https://github.com/mcleland147/sfia-workspace/commit/f3407c8a8287d3a3cb171bc1ab13808ad5b58a3c) | 2026-12-25T16:37:44+01:00 |
| `104ed5b` | [`59f29a6`](https://github.com/mcleland147/sfia-workspace/commit/59f29a62d509713b572ce90f5b10d1b66c5a0445) | 2026-12-25T17:26:17+01:00 |
| `e90462a` | [`9a7c776`](https://github.com/mcleland147/sfia-workspace/commit/9a7c7762bbde9410df2baf6ca7c4796d64173fb4) | 2026-12-25T21:09:27+01:00 |

## Référentiel GitHub rétabli — 26 décembre 2026 · VALIDÉ (périmètre documentaire)

- Horodatage de revue : 2026-12-26 14:43:12 +0100 CET. Cycle 03, Standard, documentation de l'exercice uniquement. Contrôle en lecture seule de la branche GitHub `docs/arena-5` au HEAD `8ee5a37a6fb932e7124e952939946ed29a687525` et de la méthode officielle sur `main` à `9d714b9728afd8a0b5097a42622f162cb8a2211f`. Dernier état de l'archive source : `7e06840`.
- **Constat :** malgré la dérogation initiale de publication, la consigne contradictoire du mentorat V1.1 avait conduit à poursuivre temporairement dans le dépôt local. GitHub était resté à la V7 de discussion proposée ; le dernier état source incluait V9 validée, AF-01 V1.0 validée, CA-37 et proposition de clôture du cycle 03 avec réserves. Les versions antérieures et les événements de la reprise locale restent historiques.
- **Décision DEX-02 :** Aibō réaffirme explicitement le recours exclusif à GitHub, avec publication de tous les jets et validations dans `mcleland147/sfia-workspace`, branche `docs/arena-5`, dossier `projects/arena-5/`. Aucun maintien documentaire local ni repli local en cas d'indisponibilité. Dérogation Arena 5 uniquement, conformément à l'autorisation de publication déjà tracée. Les éventuels fichiers de contrôle temporaires ne sont pas un référentiel documentaire. Révision du texte de mentorat V1.2-b1 proposée pour supprimer la contradiction ; l'intégration dans la configuration reste à effectuer par le pilote. Aucun changement de la méthode officielle.
- **Options :** état final seul (jets consultables uniquement dans l'ancien dépôt), ou reprise des douze commits documentaires source dans l'ordre réel (retenue). Les quatre fichiers modifiés sont strictement dans Arena 5, les deux fichiers de cadrage inchangés. Les anciens journaux V2–V7, la correspondance des neuf rubriques et les précisions de responsabilités présentes à distance ont été conservés en plus des changements validés. Contrôle intégral du contenu des six fichiers sur le candidat `69505cf11d07e53d29faa91e06c4b17bb26d8808` ; comparaison avec `8ee5a37a6fb932e7124e952939946ed29a687525` : 12 commits en avance, 0 en retard, quatre fichiers modifiés. Les diagrammes du dernier état source, les 37 critères et les statuts fonctionnels sont préservés.
- **Garde-fous :** publication uniquement sur la branche dédiée, en avance simple, sans réécriture de GitHub. Pas de modification de main, d'autre projet, de code, de PR ou de fusion. Pas de données personnelles/confidentielles ni de pack temporaire publié. Source méthode : template, routage et références du cycle 03 déjà relus à la ref ci-dessus. La décision porte sur le référentiel documentaire, pas sur la clôture du cycle 03, encore à valider avec réserves. R2/R5 restent à présenter à Karim.

### Correspondance des douze commits repris

| Commit source de l'archive | Commit GitHub | Date source (Paris) |
|---|---|---|
| `be491b4` | [`adef4cc`](https://github.com/mcleland147/sfia-workspace/commit/adef4cc6258f2e6273a5669d762276aa9c5602b8) | 2026-12-26T13:32:38+01:00 |
| `dc27f48` | [`14a02f4`](https://github.com/mcleland147/sfia-workspace/commit/14a02f475bc985ffa360535e7c395b7eeebb9967) | 2026-12-26T13:46:20+01:00 |
| `f2324b5` | [`97eeb10`](https://github.com/mcleland147/sfia-workspace/commit/97eeb1029fcd9f8f2e64b4757fdf38f80c7c69c2) | 2026-12-26T13:48:33+01:00 |
| `3c05e12` | [`008223b`](https://github.com/mcleland147/sfia-workspace/commit/008223b344b70ff9b5624414d1902ddc38b5dd38) | 2026-12-26T13:52:52+01:00 |
| `c90ff89` | [`fbd8e4f`](https://github.com/mcleland147/sfia-workspace/commit/fbd8e4ff6059ddd85013023814845ad3366f8463) | 2026-12-26T13:55:41+01:00 |
| `7ca6ae1` | [`bc36329`](https://github.com/mcleland147/sfia-workspace/commit/bc363299ae64c0ef915d7e6747bd2f0097692563) | 2026-12-26T13:58:24+01:00 |
| `1a1c9e4` | [`c042c84`](https://github.com/mcleland147/sfia-workspace/commit/c042c84bdfb17f61d71e90d2925a1a2f5fb43476) | 2026-12-26T13:59:28+01:00 |
| `c5b3aa4` | [`41306d9`](https://github.com/mcleland147/sfia-workspace/commit/41306d947317598ffdea8fd97e45b894ad1ecf1a) | 2026-12-26T14:03:05+01:00 |
| `1a2a6f8` | [`a0f04a2`](https://github.com/mcleland147/sfia-workspace/commit/a0f04a21484005ce1eabd404deef6a282c076904) | 2026-12-26T14:14:41+01:00 |
| `166a2b6` | [`0e6b5b8`](https://github.com/mcleland147/sfia-workspace/commit/0e6b5b899bf5a8bb201a4882e80352f6646b60e2) | 2026-12-26T14:20:42+01:00 |
| `22692a5` | [`1150125`](https://github.com/mcleland147/sfia-workspace/commit/11501257ededf06970f0856c61a9f5b118eb7fb8) | 2026-12-26T14:32:14+01:00 |
| `7e06840` | [`69505cf`](https://github.com/mcleland147/sfia-workspace/commit/69505cf11d07e53d29faa91e06c4b17bb26d8808) | 2026-12-26T14:34:43+01:00 |


## Confirmation du référentiel documentaire — 26 décembre 2026 · VALIDÉ

- **Cycle / profil :** 03, Standard, contrôle et traçabilité documentaires uniquement ; aucun mandat Cursor, aucun changement de livrable métier ni verdict de cycle.
- **Décision du pilote :** Aibō confirme avoir incorporé le texte de mentorat V1.2-b2 dans ses instructions de projet. La révision est ainsi validée (V1.2 selon DEX-01) ; le paramétrage n'a pas été inspecté indépendamment. GitHub comme source de vérité unique, publication continue, dossiers distincts `projects/<nom-du-projet>/` et branches dédiées autorisées pour chaque exercice actuel ou futur. DEX-02 reste applicable ; l'autorisation existante ne s'étend pas aux autres projets sans mandat distinct.
- **Vérification :** 2026-12-26 15:16:45 +0100 CET (Europe/Paris). HEAD GitHub avant cette trace `8c4c23245c9631781f08b5fbca0c5f1b5a5efbab` ; main officiel `9d714b9728afd8a0b5097a42622f162cb8a2211f`. Archive Arena 5 consultée en lecture seule à `7e068407778e5ea3e79daaafa5ffb167558600f0`. Les six fichiers documentaires suivis sont présents à distance, dont deux de cadrage identiques ; les écarts des quatre autres correspondent à la consolidation du référentiel, aux compléments distants préservés et à la précision des responsabilités. Aucun fichier documentaire suivi manquant ni modification locale suivie en attente. Les 13 commits historiques et les 12 commits source suivants sont tracés dans les tables ci-dessus ; les packs `.tmp-sfia-review/` non suivis restent exclus de la publication, sans valeur de référentiel. Aucune suppression de l'archive.
- **Sources :** documents du projet, compare GitHub `8ee5a37` → `8c4c232` (13 commits en avance, 0 en retard), template et routage v2.6 consultés sur main. Contrôle limité à la documentation d'Arena 5, pas à l'ensemble de la machine.
- **Périmètre et garde-fous :** seuls README et journal de décisions Arena 5 modifiés, sur `docs/arena-5`. Aucun autre projet, main, PR, fusion ou donnée confidentielle. Publication du constat en avance simple. Le cycle 03 reste ouvert jusqu'à validation explicite de la sortie avec réserves. R2/R5 Karim inchangés.


## Retrait de la copie documentaire locale — 26 décembre 2026 · VALIDÉ

- **Cycle / profil :** 03, Standard ; nettoyage documentaire autorisé par le pilote, sans modification métier ni mandat technique. Question : retirer les copies locales désormais redondantes. Decision : supprimer uniquement les fichiers d'Arena 5 après confirmation de publication, sans réécrire Git ni toucher aux autres projets.
- **Contrôle préalable :** HEAD GitHub `3f3650b39ef4c5708d0a9ebd85129e4da575541d`, main officiel `9d714b9728afd8a0b5097a42622f162cb8a2211f`, six documents présents à distance, archive source `7e06840` sans modification suivie en attente avant suppression. L'ancien export de conception v0.2 a été vérifié identique au blob `fac6b7fa0578c9dbec427f83be6d19287861197f` publié au commit `39a8ff5`.
- **Action vérifiée :** 2026-12-26 15:19:28 +0100 CET (Europe/Paris). 19 fichiers de la copie de travail `projets-exercice/arena-5/` (six documents et treize packs temporaires non suivis), ainsi qu'un export local v0.2, retirés. Les six suppressions suivies restent des modifications locales non commitées, sans push ni réécriture de l'historique ; HEAD local inchangé. Le dépôt local lui-même, le référentiel officiel et les fichiers hors périmètre, dont le pack de revue général, restent intacts. Aucun fichier de la bibliothèque ChatGPT supprimé.
- **Suite et réserves :** GitHub demeure la seule source documentaire active. Publication de ce constat limitée à l'index et au journal Arena 5, en avance simple. Cycle 03 toujours ouvert, proposition de clôture avec réserves à arbitrer ; R2/R5 Karim inchangés.


## Clôture du cycle 03 — DAF-07 · VALIDÉ avec réserves

- **Date / rôle :** 2026-12-26 15:30:51 +0100 CET · Cycle 03 Architecture fonctionnelle · Standard · Pilote produit, assisté par ChatGPT ; exercice Arena 5 uniquement. HEAD avant décision `6ea0a94ff89dd5ef93e86ace77ed96469f3876a5`, méthode officielle `9d714b9728afd8a0b5097a42622f162cb8a2211f`.
- **Question / décision Aibō :** « S'il n'y a pas d'impact et on peut avancer, avançons. On reviendra dessus au moment voulu ». Accord conditionné à l'absence d'impact bloquant, non à une absence absolue d'effet. Les deux offres partagent le planning de gestion et ses opérations ; R2/R5 ne bloquent pas leur conception. Clôture avec réserves retenue, sans validation commerciale par Karim.
- **Sources :** DAF-03/05/06, AF-01 V1.0, conception v0.2 (37 critères rédigés), revue de sortie déjà proposée, template §4.1 et guide §6.3/6.5. Écarter une clôture sans réserves ; maintenir le cycle ouvert n'apporterait pas de valeur sur le socle commun.
- **Impacts et suivi :** R2 peut modifier les états et actions d'acompte ; R5 détermine si les écrans clients et l'option de paiement font partie de la livraison. Concevoir le commun maintenant, qualifier les options séparément, faire arbitrer Karim avant de figer les écrans dépendants et l'offre. Pas de modification des diagrammes validés, des règles, tarifs ou critères de recette.
- **Acquis / point à travailler :** le pilote sait challenger la cohérence des cartes, préserver les droits et isoler les exceptions de réservation. Consolider la distinction décision métier / effet fonctionnel / preuve de vérification. Exercice suivant : transformer une rubrique validée en expérience et écran utilisables, sans inventer des fonctionnalités.
- **Verdict :** FUNCTIONAL ARCHITECTURE COMPLETE WITH RESERVES. Preuve documentaire uniquement ; aucun READY applicatif, test exécuté ou architecture technique. Cycle 04 UX/UI autorisé sur le socle commun ; ouvrir séparément son livrable.
- **Contrôle / périmètre :** README, journal et README architecture Arena 5 uniquement, sur `docs/arena-5`; avant publication, revue des sections modifiées et contrôle du diff. Aucun autre projet, main, code, PR, merge, Notion/CMP, Cursor ou choix structurant. Stop si conflit de branche ou réserve bloquant une décision future.


## Cycle 04 · UX/UI — ouvert · UX-01 V0.1 PROPOSÉ

- **Date / rôle :** 2026-12-26 15:33:33 +0100 CET · Standard, conception UX/UI de projet, pilote produit et ChatGPT mentor. Départ après DAF-07 au commit `14823083f014a502032f5914d3e5389c19a2b150`, main officiel `9d714b9728afd8a0b5097a42622f162cb8a2211f`.
- **Question :** par quelle vue principale le personnel peut-il identifier rapidement les disponibilités de ses trois terrains ? Le planning de gestion est commun aux offres A/B, aucune dépendance bloquante R2/R5.
- **Sources :** carte DAF-03, échanges DAF-05, AF-01 V1.0, conception §3–5, CA-01/02/09/37, template §4.1, routing §6.5, Engineering Principles, Knowledge Layer §6 et pratiques UX/Figma consultées comme drafts. Aucune nouvelle demande de Karim. Aucun écran existant dans le dossier projet.
- **Options / recommandation :** vue jour trois terrains côte à côte (recommandée, comparaison rapide pour téléphone/accueil) ou vue semaine par terrain (anticipation, mais davantage de navigation). Premier jet textuel dans `04-ux-ui/README.md`, exemple fictif vendredi ; pas de décision visuelle, grille mobile ni écran final. Les options UX ne sont pas les offres commerciales.
- **Impacts / réserves :** la représentation du planning ne change pas les règles métier. Maintenir les états distincts ; les retenues liées à l'acompte ne sont traitées que si l'option est retenue. R2/R5 restent à arbitrer avant de figer les écrans dépendants. Figma à l'étape visuelle après cadrage de structure et dimensions. Aucun choix technique, code, Cursor, runtime ou verdict READY. Périmètre : index, journal, nouveau dossier UX/UI du seul projet ; contrôle du diff et contenu complet avant publication ; arrêt sur conflit ou nouvel arbitrage métier nécessaire.
- **Suite :** soumettre la vue journalière à Aibō. Adapter ensuite le parcours principal, notamment mobile ; les autres écrans seront abordés progressivement. Dernier jet UX-01 V0.1 : PROPOSÉ ; aucune version UX validée. Cycle 04 ouvert, verdict de sortie non prononcé.


## UX-00 · Choix de l'outil de conception — VALIDÉ ; UX-01 V0.2 PROPOSÉ

- **Date / rôle :** 2026-12-26 18:43:11 +0100 CET · Cycle 04 UX/UI · Standard · Aibō pilote, ChatGPT conçoit. HEAD avant publication `7001de3d7a7a94ea5f714d20be295898c7c88d17` ; main officiel `0f37383901a3e3298a56352542a6638045aff842`. Main a avancé de dix commits depuis le précédent contrôle (`9d714b9`), uniquement dans `projects/sfia-studio-next/` ; template, routage et sources méthode applicables inchangés. Aucun changement de la branche Arena 5.
- **Décision Aibō :** « Pour l'UX, on va plutôt le faire via Figma. » Figma sert à produire et challenger les maquettes éditables ; GitHub reste référentiel des décisions et versions. Comparaison : aperçu textuel utile comme premier jet, Figma apporte une revue visuelle directe et une source d'écran, sans validation automatique. Maintenir le jet V0.1 et la question du choix de vue.
- **Livrable :** [Arena 5 — UX/UI](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV), [frame UX-01 · Planning · V0.2](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=2-129), version Figma `2437316735223562701`. Vue jour, trois terrains, 1440 × 900 provisoires, Inter, couleurs annotées par texte, composants de créneau réutilisés et boutons SDS ; seule structure de l'écran de gestion du gérant. La frame présente un scénario fictif, ni application ni données réelles. Deux heures d'une même réservation/blocage visibles en un seul bloc. Capture inspectée, couches éditables. Aucun prototype interactif, mobile ou runtime ; aucune validation de l'écran, de la taille ni de la charte.
- **Impacts / réserves :** R2 et R5 inchangées ; aucun nouveau besoin Karim, pas de décision commerciale, stack ou livraison. Maintenir le lien avec DAF-03/05/06 et DAF-07. User GO couvre Figma pour l'exercice et les commits documentaires sur la branche dédiée, pas l'élargissement de périmètre ni d'autres actions externes. Aucun partage Figma modifié. Périmètre Git : index, journal, README UX/UI uniquement ; preuve par diff complet et vérification de la publication, sans main/PR/merge/Cursor/code.
- **Suite :** Aibō examine le premier écran dans Figma, arbitre la vue principale, puis déclinaison mobile et parcours, une question à la fois. V0.2 PROPOSÉ ; dernier jet V0.1 préservé. Aucun READY.


## UX-01 · Planning V0.3 PROPOSÉ — noms et thèmes

- **Date / rôle :** 2026-12-26 18:51:12 +0100 CET (Europe/Paris) · Cycle 04 UX/UI · Standard · Aibō pilote, ChatGPT conçoit et documente. HEAD avant publication `9d72dba8269994a2fd3a0bc4943c19b5d8124067`, main officiel `0f37383901a3e3298a56352542a6638045aff842` vérifiés ; template et routage consultés, aucun changement de branche depuis le dernier contrôle. Sources : UX-01 V0.2, DAF-03/05/06 et DAF-07, retour du pilote sur la maquette.
- **Orientations explicites d'Aibō :** remplacer la numérotation visible par des noms (exemples Pastoret, Becam, Bodemer), sobriété avec possibilité d'accents colorés, modes clair/sombre souhaités. Acceptation provisoire du sens visuel, pas validation complète de l'écran. Les noms sont illustratifs, pas une décision de Karim.
- **Options / recommandation :** noms plutôt que numéros (repérage plus naturel) ; thème clair seul (moins de conception) ou deux thèmes coordonnés (préférence explicitement exprimée, confort d'usage, charge de design et recette supplémentaire). Retenir les deux modes avec variables sémantiques communes et une palette sobre, états toujours textuels. Proposition de sélecteur en bas de navigation ; comportement futur non arbitré.
- **Livrable / preuve :** [Clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-62) / [Sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-253), version Figma `2437320609314195970`, frames bureau proposées 1440 × 900 ; deux captures inspectées ; V0.2 et historique préservés. Aucun runtime, prototype interactif, validation intégrale, verdict READY ou charte définitive. Dernier jet V0.3 PROPOSÉ, première version validée encore absente.
- **Impacts / réserves :** aucun changement d'identité des terrains, de modèle métier, de règle de réservation, de droit ni des réserves R2/R5 ; choix visuels transverses à reprendre aux écrans suivants et dans la recette, effort à qualifier. Persistance du thème, mobilité et détails d'interaction ouverts. Aucune nouvelle fonction d'administration ou décision du commanditaire.
- **Périmètre / contrôles :** fichier Figma Arena 5 uniquement ; index, journal, README UX/UI sur `docs/arena-5` uniquement. Revue des contenus et du diff, avance simple, aucune modification main/PR/merge/code/Cursor/Notion. Stop sur divergence concurrente ou arbitrage métier non qualifié. Prochain pas : revue Aibō des deux thèmes et ajustements progressifs du planning, sans anticiper la conception détaillée des autres parcours.


## UX-01 · Planning V0.4 PROPOSÉ — correction des libellés

- **Date / rôle :** 2026-12-26 19:08:50 +0100 CET (Europe/Paris) · Cycle 04 UX/UI · Standard, correction ciblée à faible risque · Aibō pilote, ChatGPT conçoit/documente. HEAD `b10ab60ff909090bcae0a8a4784bf96a3e1f7e1e`, main `0f37383901a3e3298a56352542a6638045aff842` vérifiés avant écriture ; template et routage consultés. Source : retour explicite « Pastore, Beckham et Bodmer » sur UX-01 V0.3.
- **Décision du pilote :** trois noms pour les maquettes, Terrain Pastore, Terrain Beckham, Terrain Bodmer. Correction directe des six libellés existants, sans dupliquer les écrans ni changer leurs identifiants ; pas d'option concurrente utile. Historique V0.3 préservé par version enregistrée Figma et commit antérieur. Correction validée par Aibō uniquement, pas de validation du planning ni décision métier de Karim.
- **Preuve / impacts :** captures clair et sombre inspectées, frames `7:62` et `7:253` renommées V0.4, version Figma `2437327519387793104`. Aucun changement métier, visuel hors libellés, coût additionnel substantiel identifié, R2/R5 inchangées. Aucun READY, prototype, code ou runtime.
- **Périmètre et suite :** index, journal et README UX/UI uniquement sur `docs/arena-5`, contrôle contenu/diff et publication ; pas de main/PR/merge/Cursor. Stop sur divergence. Dernier jet UX-01 V0.4 PROPOSÉ, aucune version UX validée ; poursuivre revue progressive.


## UX-01 · V1.0 — VALIDÉ (socle du planning, ajustements ouverts)

- **Date / rôle :** 2026-12-26 19:21:29 +0100 CET (Europe/Paris) · Cycle 04 UX/UI · Standard · Aibō pilote, ChatGPT mentor. HEAD `ed39a72402a48907905ac855415f68e3b70bfbad`, main `0f37383901a3e3298a56352542a6638045aff842` contrôlés, template et routage consultés. Source : retour explicite du pilote sur V0.4, « J'aime bien, je valide ».
- **Décision :** validation du premier jet de l'espace gestion : simplicité, disposition du planning quotidien, noms de terrains, principe clair/sombre. Validation du socle avec quatre ajustements explicites (visibilité/sélecteur de thème, légende et couleurs identiques, marque Arena Five, déconnexion). V1.0 représente V0.4 sans modification métier. Version Figma enregistrée `2437357128320937721`. Pas de validation globale des écrans, du cycle, ni de Karim.
- **Impact / suite :** jet ciblé V1.1-b1 à proposer ; clarifier le sélecteur icônes + libellés, améliorer le contraste et faire correspondre les couleurs aux états, rendre Déconnexion accessible. Ne pas modifier le nom du dossier ni les autres projets ; R2/R5 préservées. Preuve documentaire et maquette, aucun READY, runtime, code ni prototype.
- **Périmètre :** index, journal, README UX/UI uniquement sur la branche d'exercice, revue du contenu et diff avant publication. Stop si divergence ; aucun main/PR/merge/Cursor. Cycle 04 ouvert.


## UX-01 · V1.1-b1 PROPOSÉ — thème, légende, nom et déconnexion

- **Date / rôle :** 2026-12-26 19:25:04 +0100 CET (Europe/Paris) · Cycle 04 UX/UI · Standard, corrections visuelles ciblées · Aibō pilote, ChatGPT conçoit/documente. HEAD `6391e1f33e843bb8fa012efeabe2a3e1fcd98356`, main `0f37383901a3e3298a56352542a6638045aff842` contrôlés. Source : validation V1.0 et quatre demandes du pilote ; routage/template consultés.
- **Options / recommandation :** icônes seules (compactes, mais ambiguïté) vs icônes + libellés (compréhensibles) : choisir soleil/Clair et lune/Sombre avec état actif, dans l'en-tête. Légende petites pastilles vs échantillons plus grands identiques aux cellules : choisir les échantillons, vert/bleu/ambre, avec texte ; fond Bloqué ambre plutôt que gris pour le différencier du neutre. Déconnexion explicite en pied de menu, sans la confondre avec thème. Marque Arena Five, identifiants techniques stables.
- **Preuves :** [Clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-62) et [Sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-253), version Figma `2437333815246281673`. Composants/variables réutilisés, palette partagée et six ratios calculés documentés. Premier contrôle visuel : texte sombre de légende insuffisant, correction ciblée et deux nouvelles captures conformes au besoin de lisibilité, sans conclure à l'accessibilité complète. La V1.0 est préservée dans l'historique Figma et Git.
- **Impact / réserves :** une action de sortie de session visible est désormais exigée ; préciser et tester la fin de session et le retour à l'écran de connexion plus tard. Ni nouveau droit ni règle métier, pas de développement, prototype ou runtime, R2/R5 inchangées. Nouveau jet V1.1-b1 PROPOSÉ ; V1.0 reste dernière validation du socle ; aucune validation du cycle.
- **Périmètre / suite :** index et README UX/UI titrés Arena Five, journal ; seulement le dossier `projects/arena-5/` et branche `docs/arena-5`, fichier Figma dédié ; revue contenu/diff, vérification publication, pas de main/PR/merge/Cursor. Stop sur divergence. Soumettre les retouches au pilote puis poursuivre la revue progressive du planning.


## UX-01 · V1.1 — acceptation du premier jet (VALIDÉ, ajustement horaire ouvert)

- **Date / rôle :** 2026-12-29 15:12:06 +0100 CET (Europe/Paris) · Cycle 04 UX/UI · Standard · Aibō pilote, ChatGPT mentor. Reprise HEAD `1c6656564f202cdc0f8389d3368dea15898f48eb`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés. Main a avancé de 41 commits depuis le 26/12 ; le compare montre des modifications dans Studio Next et son workflow CI, sans modification Arena Five, du template ni du routage relus. Aucune convergence Studio applicable à cet exercice autonome.
- **Source / décision :** appréciation explicite de la légende et du premier jet, accord de poursuivre après une seule amélioration visuelle de « 14 h – minuit » à côté de Vendredi. Validation de progression V1.1 limitée au premier écran et à sa direction visuelle, snapshot Figma `2438422761242314834`. Aucun accord sur la future retouche ni validation du cycle ou de Karim.
- **Impacts / suite :** présenter l'horaire de façon plus lisible sans modifier les horaires métier ; puis traiter les clics et chemins fonctionnels, en commençant par la création de réservation. R2/R5 et autres réserves inchangées. Aucun code, runtime, prototype ni READY.
- **Périmètre / preuve :** index, journal, README UX/UI dans `projects/arena-5/` seulement, branche `docs/arena-5`, contrôle contenu/diff, publication vérifiée ; stop sur divergence concurrente. Aucun main, PR, merge ou Cursor.


## UX-01 · V1.2-b1 PROPOSÉ — horaire d'ouverture

- **Date / rôle :** 2026-12-29 15:14:59 +0100 CET (Europe/Paris) · Cycle 04 UX/UI · Standard, retouche limitée · Aibō pilote, ChatGPT conçoit/documente. HEAD `1e2e0f8dbd1a435c8f46c4d54bd9d1394a39213d`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés. Source : retour Aibō du 29 décembre et V1.1 acceptée ; template/routage relus lors de la reprise.
- **Options / recommandation :** texte seul agrandi (simple mais moins distinct) vs pastille neutre horloge + texte (repérage et contraste). Retenir la pastille informative sans affordance d'action : texte plus grand, fond neutre du thème, composant Clock de la bibliothèque existante. Aucun changement de règle métier.
- **Preuves :** [Clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-62) / [Sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-253), version Figma `2438414296951135301`, 2 captures contrôlées, IDs frames stables, V1.1 historisée. Dernier jet V1.2-b1 PROPOSÉ, dernière validation V1.1. Contrôle de maquette seulement.
- **Impacts / suite :** aucun changement du planning, de la légende, des paiements ou des droits ; pas de nouveau composant métier ni impact technique structurant. R2/R5 inchangées. Prochaine étape UX-02 à ouvrir : création d'une réservation, entrée depuis un créneau libre et Nouvelle réservation, une question à la fois. Aucun prototype ou test runtime.
- **Périmètre / garde-fous :** fichier Figma dédié et index, README UX/UI, journal uniquement `projects/arena-5/` sur `docs/arena-5`. Contrôle du contenu et du diff, publication vérifiée ; stop sur divergence. Aucun main, PR, merge, Cursor ou élargissement de cycle.


## UX-01 · V1.2-b2 PROPOSÉ — encadré d'horaire

- **Date / rôle :** 2026-12-29 15:20:50 +0100 CET (Europe/Paris) · Cycle 04 UX/UI · Standard, retouche ciblée · Aibō pilote, ChatGPT conçoit/documente. HEAD `0664107383bddf9fda7f28af6da54aca43a49365`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template relus. Source : retour Aibō sur V1.2-b1, demande de fond coloré et encadré, validation préalable à la suite.
- **Option / recommandation :** fond neutre initial vs bleu-gris légèrement teinté et bordure fine, retenir la seconde proposition pour visibilité sans emprunter les couleurs des états Libre/Réservé/Bloqué. La plage existante reste 14 h – minuit ; pas de décision sur des horaires métier.
- **Preuve / impact :** captures clair et sombre vérifiées, version Figma `2438418882911078678`, deux variables information/horaire dans collection existante, aucun changement de structure, de droits ou de règle. V1.2-b1 conservée. Dernier jet V1.2-b2 PROPOSÉ, dernière validation V1.1 ; accord sur le principe du précédent jet, sans validation anticipée de V1.2.
- **Gate et suite :** ne pas ouvrir UX-02 avant validation explicite d'Aibō ; puis création d'une réservation, pages et interactions une à une. R2/R5 inchangées. Aucun prototype, runtime, READY ou engagement commercial. Périmètre Figma dédié et trois documents Arena Five uniquement sur `docs/arena-5`, revue des contenus/diff, publication vérifiée, stop sur divergence ; aucun main/PR/merge/Cursor.


## UX-01 · V1.2 VALIDÉ — planning de gestion

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard · Aibō pilote, ChatGPT mentor/documente. HEAD `b158eec5053a955b347b81d3dda54cd484e72d4c`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template relus.
- **Décision :** validation explicite du dernier jet V1.2-b2 par Aibō, et passage au parcours suivant. Version Figma `2438423719030503136`, même contenu visuel, dernier jet et dernière version validée UX-01 V1.2. Historique antérieur intact.
- **Portée :** planning de gestion bureau, clair/sombre et horaire. Aucun arbitrage Karim, aucune validation du cycle/interaction/mobile/runtime ni READY ; R2/R5 inchangées. Prochaine étape UX-02, créer une réservation (créneau libre ou bouton Nouvelle réservation).
- **Périmètre :** documentation uniquement dans Arena Five, branche dédiée, fichier Figma dédié ; contrôle contenu/diff, publication vérifiée, stop sur divergence ; aucune action technique, main, PR, merge ou Cursor.


## UX-02 · V0.1 PROPOSÉ — ouverture d'une réservation

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, conception d'un parcours limité · Aibō pilote, ChatGPT mentor/conception. HEAD `93a23658ab55789f123e287d3ab0358ffae03248`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template relus à la reprise. Sources : conception §3–6, CA-01/02, architecture DAF-03/05, UX-01 V1.2 (validée).
- **Question / options :** ouvrir un formulaire sans perdre le contexte ; page dédiée vs panneau latéral. Recommandation du mentor, non décision : panneau 510 px, deux entrées vers même formulaire ; 1 h par défaut proposée, date affichée, créneau prérempli seulement si clic sur case. Exemple fictif Pastore vendredi 15–16 h, 60 €, pas d'acompte. Recherche par téléphone avant identification ; pas d'obligation de compte. Pas de blocage en phase de saisie ni modification tarifaire.
- **Preuves / impact :** version Figma `2438419807377587282`, quatre maquettes bureau et captures contrôlées, 12 interactions de navigation relues : entrées et retour Annuler/×, aucun autre contrôle fonctionnel. Pas de test lecteur prototype ni runtime. UI locale réutilisant les thèmes, champs éditables, pas de nouveau choix structurant. [Détails UX-02](04-ux-ui/README.md#ux-02--créer-une-réservation-espace-de-gestion--v01--proposé). Validation de UX-01 non étendue aux interactions. R2/R5 inchangées.
- **Gate / suite :** V0.1 PROPOSÉ, aucune version validée de UX-02 ; faire valider la disposition et les deux entrées, puis concevoir la recherche/identification client. Aucun READY ni validation du cycle/accord Karim. Mobile, selections, confirmation, concurrence, acompte et autres parcours ouverts.
- **Périmètre :** seulement README projet, README UX/UI et journal sur `docs/arena-5`, fichier Figma dédié. Contrôle diff/contenus et publication, stop sur divergence ; aucun changement main, PR, merge, code ou Cursor.


## UX-02 · V1.0 VALIDÉ — panneau et points d'entrée

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard · Aibō pilote, ChatGPT mentor/documente. HEAD `f14adb1eaa64a1bd2f2a0a0249ce157c6a6b59f8`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template consultés.
- **Décision :** validation du panneau et des deux points d'entrée explicitement par Aibō. Figma `2438436067591057286`, quatre maquettes, pas de changement visuel ; première validation UX-02 V1.0. Dernière validation UX-01 V1.2 inchangée.
- **Portée :** pas de validation de l'identification client, de la création réelle, des paiements, du mobile, du lecteur de prototype ou du cycle 04 ; R2/R5 et droits inchangés. Suite V1.1-b1 : recherche par numéro, confirmation identité, fiche existante/nouvelle/ambiguë.
- **Périmètre :** documentation Arena Five uniquement, branche dédiée et fichier Figma dédié ; contrôle des contenus/diff et publication vérifiée ; stop divergence. Aucun main/PR/merge/Cursor/code.


## UX-02 · V1.1-b1 PROPOSÉ — identification du réservataire

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, extension circonscrite du panneau · Aibō pilote, ChatGPT mentor/conception/documentation. HEAD `c8bfc73c43e240fd5a07851a775a5ba299f88b51`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template consultés à la reprise. Sources : conception §6, §3–4, CA-01/02, DAF-03/05 et UX-02 V1.0 validée.
- **Question / options :** recherche par téléphone intégrée ou écran dédié. Recommandation : intégrer les trois résultats (fiche unique, aucune, partagé) dans le panneau, afin de garder le contexte du créneau. Confirmer prénom et numéro avant sélection, ni compte obligatoire ni rapprochement automatique. Prénom et téléphone requis, e-mail facultatif pour nouvelle fiche. En cas de doute, vérifier avant de rattacher ; aucune divulgation d'historique ou fusion. La fiche sélectionnée rend l'action de création possible visuellement si le créneau est complet ; pas de création réelle.
- **Preuves / impacts :** Figma `2438428092387836120`, dix frames dans les deux thèmes, revue de cinq captures, navigation du cas existant relue (saisie simulée), fermetures vers planning. Les autres résultats sont des états de maquette non fonctionnels. [Détails et liens](04-ux-ui/README.md#ux-02--créer-une-réservation--v11-b1--proposé-identification-du-client). UI existante réutilisée, aucun changement de règle, aucun arbitrage Karim ; pas de test runtime ou du lecteur. V1.0 préservée dans Git et Figma.
- **Gate / suite :** V1.1-b1 PROPOSÉ, V1.0 dernière version validée pour le panneau et les entrées, UX-01 V1.2 inchangée. Soumettre l'identification à Aibō puis traiter la confirmation réelle et la concurrence. R2/R5 inchangées ; cycle ouvert, aucun READY ni engagement commercial.
- **Périmètre :** trois documents sous `projects/arena-5/` sur `docs/arena-5`, fichier Figma dédié ; revue contenu/diff et preuve de publication, stop divergence. Aucun main, autre projet, PR, merge, code ou Cursor.


## UX-02 · V1.1-b1 — distinction fiche client / compte personnel (clarification et question ouverte)

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard · Aibō pilote, ChatGPT mentor. HEAD `cc298fb8bc980c3fe8646cb9ef349b240ae62a3a`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés ; template et routage relus. Sources : conception §6, UX-02 V1.1-b1 et échange avec Aibō.
- **Clarification Aibō :** le pilote envisage d'abord nom et prénom et e-mail obligatoire, puis retire explicitement ces demandes après avoir distingué fiche client et compte personnel. Dans l'espace de gestion, une réservation téléphonique peut créer une fiche (prénom et numéro obligatoires, e-mail facultatif) sans créer de compte. Les confirmations SMS restent possibles sans compte. L'inscription autonome exige des coordonnées vérifiées (e-mail et téléphone), conformément à §6 ; le client crée son propre compte. Maintien des champs de la maquette : accord ponctuel, sans validation globale de V1.1-b1.
- **Question ouverte :** le personnel devrait-il également créer les comptes clients ? Option A : inscription par le client uniquement ; faible friction pour le personnel, moins de droits et de maintenance, mais le client doit s'inscrire lui-même. Option B : invitation déclenchée par le personnel, puis inscription et vérifications par le client ; accompagnement possible à l'accueil, mais ajout d'un flux, gestion des invitations, droits, erreurs d'adresse et support. Option C : création complète par le personnel ; accompagnement direct, mais risques d'usurpation, d'erreur, de comptes inutilisés et charge de sécurité/support ; ne jamais faire définir ou connaître le mot de passe par le personnel.
- **Recommandation du mentor, non décision :** A pour le périmètre simple Arena Five. Réutiliser la fiche lors d'une inscription ultérieure, après contrôles de téléphone et référence antérieure (pas de rapprochement automatique sur le seul numéro, ni divulgation en cas de doute). B à envisager seulement si le besoin d'accompagnement est confirmé ; C non recommandée. Aucun nouvel engagement envers Karim. Le choix ne bloque pas la création de réservation actuelle ; ne pas ajouter de compte, invitation, droit ou champ à la maquette à ce stade.
- **Suite / garde-fous :** soumettre l'arbitrage à Aibō, puis poursuivre la confirmation de réservation après validation de la recherche. V1.1-b1 reste PROPOSÉ, V1.0 dernière version validée pour le panneau et les entrées ; Figma inchangé, R2/R5 inchangées. Aucun READY. Journal uniquement dans `projects/arena-5/` sur `docs/arena-5`, revue du diff et contrôle de publication ; aucun main, autre projet, code, PR, merge ou Cursor.


## UX-02 — mode de création du compte personnel (option A VALIDÉE)

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard · Aibō pilote, ChatGPT mentor/documente. HEAD `f37d6f4aa4fecb8700e5d4d5887437b184adbaa0`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template relus. Sources : clarification précédente dans le journal, conception §6, architecture DAF-03/05, UX-02 V1.1-b1.
- **Décision Aibō :** « Option A pour moi. » Retenir l'inscription du client par lui-même ; personnel limité à la fiche et aux réservations. Options B (invitation assistée) et C (création complète par le personnel) écartées du périmètre courant ; B réexaminable sur besoin avéré. Aucune invitation, compte par le personnel ni gestion des identifiants client à concevoir aujourd'hui.
- **Portée :** option A de création du compte uniquement, indépendante du rattachement sécurisé **option B** déjà validé en conception §6 (vérification SMS, référence de réservation, contrôle d'ambiguïté), et des offres A/B à soumettre à Karim (R5). Les champs de la fiche restent prénom + téléphone requis, e-mail facultatif, les confirmations sans compte via SMS. Aucune nouvelle exigence d'écran, modification de règle métier ou changement de Figma. Décision pilote d'exercice, non engagement de Karim.
- **Gate / suite :** mode de création VALIDÉ, UX-02 V1.1-b1 demeure PROPOSÉ tant que la maquette d'identification n'est pas explicitement validée. V1.0 dernière validation du panneau ; confirmation de réservation ensuite. R2/R5, mobile, runtime et cycle 04 non clôturés, aucun READY.
- **Périmètre :** journal, README UX et index du projet uniquement sur `docs/arena-5`, contrôle contenu/diff, publication vérifiée ; aucun autre projet, main, Figma, PR, merge, code ou Cursor.


## UX-02 · V1.1 VALIDÉ — identification du réservataire

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard · Aibō pilote, ChatGPT mentor/documente. HEAD `56d8733a26837beb852daa2584fb9d09c133a811`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template relus.
- **Décision :** validation explicite par Aibō du jet UX-02 V1.1-b1, incluant la recherche par numéro, trois résultats, fiche sélectionnée et les deux thèmes. Version Figma `2438445379114128992`, contenu inchangé ; dernier jet et dernière version validée UX-02 V1.1. Inscription autonome pour le compte personnel, accord précédent maintenu.
- **Portée :** maquettes et ergonomie uniquement ; aucune preuve runtime ou du lecteur, pas de validation de la confirmation, du mobile, du paiement, des réserves R2/R5 ni du cycle 04. UX-01 V1.2 inchangée. Suite V1.2-b1 : traiter la confirmation sans acompte, retour au planning, conflit de disponibilité ; un sujet à la fois.
- **Périmètre :** documents et fichier Figma dédiés à Arena Five ; contrôle des contenus/diff et de la publication, stop divergence ; aucun autre projet, main, PR, merge, code ou Cursor.


## UX-02 · V1.2-b1 PROPOSÉ — confirmation et conflit de disponibilité

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, suite ciblée du parcours · Aibō pilote, ChatGPT mentor/conception/documentation. HEAD `70b2456aad5cdd29a943f513f75b9e8a3e053e26`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template relus à la reprise. Sources : conception §3–6, CA-01/02, DAF-03/05, UX-02 V1.1 validée.
- **Question / options :** page de confirmation séparée vs retour immédiat au planning avec message non bloquant. Recommandation du mentor, non décision : seconde option. Cas fictif sans acompte, Pastore 15 h–16 h, 60 €. Après contrôle atomique et création effective, passer le créneau à Réservé, fermer le panneau, afficher encadré vert fermable sans incidence sur l'état. Distinguer confirmation et règlement/envoi. En cas de conflit, aucune création, conserver fiche et formulaire, montrer planning actualisé, message explicite et bouton grisé jusqu'à nouvelle sélection disponible/recalcul du prix ; aucun changement automatique. Aucun arbitrage Karim.
- **Preuves / impacts :** Figma `2438439417204801264`, six nouvelles frames clair/sombre, quatre captures principales contrôlées, correction ciblée d'ancrage dans le titre. Composants/variables locaux et Inter conservés. [Détails et liens](04-ux-ui/README.md#ux-02--créer-une-réservation--v12-b1--proposé-confirmation-et-retour-au-planning). Clic du cas succès et fermeture du message relus, variante de conflit statique avec retour au planning, choix alternatif non fonctionnel. Pas de test du lecteur/runtime, ni enregistrement réel, paiement ou notification. Historique V1.1 préservé.
- **Gate / suite :** jet V1.2-b1 PROPOSÉ, UX-02 V1.1 dernière validée, UX-01 V1.2 inchangée. Revue du pilote avant détail d'une réservation existante. R2/R5, mobile, paiement conditionnel et cycle 04 non clôturés, aucun READY.
- **Périmètre :** fichier Figma dédié, index/README UX/UI/journal seulement sous `projects/arena-5/` sur `docs/arena-5`. Contrôle contenu/diff, publication vérifiée ; stop divergence. Aucun autre projet, main, code, PR, merge ou Cursor.


## UX-02 · V1.2-b2 PROPOSÉ — bandeau temporaire de confirmation

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, retouche ciblée · Aibō pilote, ChatGPT mentor/conception/documentation. HEAD `45cdfc4de415ae5c7d0ebfc0109e5821256ac711`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template relus. Sources : retour explicite Aibō, UX-02 V1.2-b1, conception §3–6, CA-01/02.
- **Retour / options :** accord sur la fermeture automatique du panneau après succès, planning du même jour, créneau Réservé et rappel du terrain/horaire. Rejet de la fermeture manuelle du message. Variante longue temporaire, sans bouton ni croix, sur largeur de la zone de travail ; recommandation du mentor : durée de cinq secondes, à valider. Disparition indépendante de l'état de la réservation ; aucune interruption du travail. Pas de nouveau besoin métier.
- **Preuves :** Figma `2438441341293506043`, [48:1010](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=48-1010) / [48:1177](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=48-1177), deux captures inspectées ; maintien du planning et du composant Réservé. Clic de création redirigé vers le bandeau, transition automatique de cinq secondes vers l'état déjà actualisé, configuration relue. Aucun test lecteur/runtime, ni création, envoi ou paiement réels. V1.2-b1 préservée dans Git et Figma.
- **Gate / suite :** orientation temporaire retenue pour le jet, V1.2-b2 PROPOSÉ, V1.1 dernière validée. Conflit V1.2-b1 inchangé et non validé, R2/R5 inchangées. Faire revoir le bandeau (durée et aspect) et confirmer le jet avant détail d'une réservation. Aucun READY, aucun arbitrage Karim ni validation du cycle.
- **Périmètre :** index/README UX/UI/journal uniquement dans `projects/arena-5/` sur `docs/arena-5`, fichier Figma dédié ; revue contenu/diff, publication vérifiée, arrêt sur divergence. Aucun autre projet, main, code, PR, merge ou Cursor.


## UX-02 · V1.2-b3 PROPOSÉ — agencement du bandeau

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, retouche ciblée · Aibō pilote, ChatGPT mentor/conception/documentation. HEAD `f1011c9fc5adc1ae3df165de40e0e76948396a17`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template relus. Sources : retour Aibō sur l'agencement du jet V1.2-b2, UX-02 V1.1 validée et conception §3–6.
- **Options / recommandation :** bandeau sur toute la largeur en bord supérieur (V1.2-b2) vs bandeau intégré à l'espace vacant de la barre de date. Retenir la seconde proposition pour cohérence visuelle, en évitant une nouvelle rangée qui ferait bouger le planning. 530 × 44 px, arrondi, texte sur une ligne, sans fermeture manuelle ; durée de cinq secondes proposée conservée. Aucun changement de fonctionnalité ni de notification.
- **Preuves :** Figma `2438443901644266459`, [52:1098](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=52-1098) / [52:1259](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=52-1259), deux captures contrôlées, deux transitions automatiques relues ; pas de test lecteur/runtime. V1.2-b2 préservée dans Git et Figma. Aucun recouvrement des commandes, grille et légende maintenues ; créneau Réservé conservé.
- **Gate / suite :** V1.2-b3 PROPOSÉ, V1.1 dernière validée ; revue de l'agencement, durée et du conflit inchangé avant détail de réservation. R2/R5, mobile et cycle 04 non clôturés ; aucun READY ni arbitrage Karim.
- **Périmètre :** fichier Figma dédié ; index, README UX/UI et journal sous `projects/arena-5/` sur `docs/arena-5` ; contrôle contenu/diff, publication vérifiée ; arrêt divergence. Aucun autre projet, main, code, PR, merge ou Cursor.


## UX-01 · V1.3-b1 PROPOSÉ / UX-02 · V1.2-b4 PROPOSÉ — navigation par date

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, amélioration ciblée de navigation et compatibilité du bandeau · Aibō pilote, ChatGPT mentor/conception/documentation. HEAD `cba0b9cfee10e1bb0b9bcfc191d8795056d65604`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template relus. Sources : retour explicite Aibō, UX-01 V1.2 validée, UX-02 V1.2-b3, conception/architecture fonctionnelles. Accord favorable de principe sur l'agencement du bandeau, pas validation complète du jet.
- **Question / options :** conserver les boutons textuels avec navigation séquentielle (limite : parcours long pour une date éloignée) ou flèches compactes + calendrier de sélection directe (recommandé). Ne pas créer de grille d'occupation mensuelle supplémentaire à ce stade. Date cliquable, sélection mois/année/jour, flèches jour et mois distinctes, Aujourd’hui conservé ; actualisation de la grille journalière et des horaires. Bandeau de confirmation adapté sans changer sa nature ni le planning.
- **Preuves / impacts :** Figma `2438447363385103745`, dix nouvelles frames desktop 1440 × 900, deux thèmes, six captures contrôlées. Voir [navigation, bandeau, et liens des frames](04-ux-ui/README.md#ux-01--planning--v13-b1--proposé-navigation-par-date). Prototype limité au calendrier ouvert/fermé, sélection des deux dates fictives et transition de confirmation cinq secondes ; autres commandes illustratives, ancien flux de création non redirigé en attente de validation. Contrat futur accessibilité/clavier à qualifier. Aucun lecteur/runtime testé, aucune donnée réelle, règle métier, nouveau besoin commercial ni arbitrage Karim.
- **Gate / suite :** UX-01 V1.3-b1 et UX-02 V1.2-b4 PROPOSÉS ; UX-01 V1.2 et UX-02 V1.1 dernières validées. Demander validation humaine, harmoniser ensuite les dépendances, poursuivre le détail de réservation existante. Conflit, R2/R5, mobile, paiements conditionnels et cycle 04 non clôturés, aucun READY.
- **Périmètre :** fichier Figma dédié ; index, README UX/UI et journal sous `projects/arena-5/` sur `docs/arena-5`. Contrôler diff et publication ; stop divergence. Aucun autre projet, main, code, PR, merge ou Cursor.


## UX-01 · V1.3-b1 — question ouverte : raccourci Aujourd’hui

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, revue ergonomique · Aibō pilote, ChatGPT mentor. HEAD `85156acbd49e6f947dd29c1b716340d8cf9da0e8`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés. Sources : retour Aibō, [UX-01 V1.3-b1](04-ux-ui/README.md#ux-01--planning--v13-b1--proposé-navigation-par-date), UX-01 V1.2 validée, UX-02 V1.2-b4 proposée.
- **Constat :** retour favorable sur la navigation, mais le pilote questionne la valeur du raccourci Aujourd’hui présent dans la barre. Il sert à revenir à la journée courante après consultation d'une date éloignée (ex. réservation dans deux mois), en un clic et sans naviguer dans les mois. Aucun rejet ou validation complète considéré acquis.
- **Options / recommandation :** conserver le bouton permanent (un clic, mais commande de plus) ; le déplacer dans le calendrier (deux clics, accès direct même depuis un autre mois, barre épurée) ; le supprimer entièrement (moins d'éléments, mais retour manuel). Mentor : privilégier le raccourci dans le calendrier plutôt que dans la barre ; distinguer visuellement aujourd'hui et la date sélectionnée. Recommandation, pas décision ni mise à jour visuelle à ce stade.
- **Impacts / gate :** seulement navigation UX ; aucun changement métier, planning, réservation ou règle de paiement. Attendre arbitrage Aibō avant nouvelle maquette UX-01 et vérification de compatibilité UX-02. Derniers jets V1.3-b1 / V1.2-b4 PROPOSÉS et versions validées V1.2 / V1.1 inchangés. Conflit et R2/R5 restent ouverts ; aucun READY. Journal seul modifié, Figma inchangé. Périmètre `projects/arena-5/` sur `docs/arena-5`, aucun autre projet, main, technique, PR ou merge. Arrêt sur divergence.


## UX-01 · V1.3 VALIDÉ (navigation) / UX-02 · V1.2-b5 PROPOSÉ — raccourci calendrier

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, revue ciblée · Aibō pilote, ChatGPT mentor/conception/documentation. HEAD `096321ca9bb89fd56c32a94ebca6d774357eb036`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template consultés. Sources : retour Aibō sur V1.3-b1, question ouverte du raccourci, prévisualisation et réponse explicite « ça c'est très très bien… on va conserver ça ».
- **Décision Aibō :** conserver « Revenir à aujourd’hui » dans le calendrier uniquement (option intermédiaire, deux clics), supprimer bouton permanent. Validation limitée à la navigation et à ce choix ergonomique, UX-01 V1.3 ; V1.3-b1 remplacée sur ce point. UX-02 V1.2-b5 proposée pour compatibilité, bandeau conservé et aligné à droite ; aucun changement métier, commercial, paiement ni arbitrage Karim.
- **Preuves / impacts :** Figma `2438460107060645058`, douze frames, quatre captures contrôlées, 22 interactions relues, ancien prototype préservé ; retour depuis le 15 vers le 8 janvier (date du jour fictive). [Maquettes et limites](04-ux-ui/README.md#ux-01--planning--v13--validé-navigation-et-raccourci-calendrier). Accessibilité réelle, autres dates/commandes, lecteur et runtime non testés. Ancien flux de création non redirigé à ce stade. Validation du choix ≠ validation de l'application.
- **Gate / suite :** UX-01 V1.3 VALIDÉ navigation, UX-02 V1.2-b5 PROPOSÉ (V1.1 dernière validée). Revoir retour de création et conflit avant harmonisation et détail de réservation. R2/R5, paiement conditionnel, mobile et cycle 04 ouverts, aucun READY.
- **Périmètre :** fichier Figma dédié ; index, README UX/UI, journal uniquement sous `projects/arena-5/` sur `docs/arena-5`. Contrôler diff et publication, stop divergence ; aucun autre projet, main, code, PR, merge ou Cursor.


## UX-03 · V0.1 PROPOSÉ — consultation d'une réservation existante

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, premier jet détail gestion · Aibō pilote, ChatGPT mentor/conception/documentation. HEAD `66a9c915c83ff90a5873c1facddb4da659889590`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template consultés. Sources : conception §3–6, DAF-03/05/06, UX-01 V1.3 et UX-02 V1.1. Aibō autorise l'étape suivante, sans validation globale de la confirmation/du conflit UX-02.
- **Question / options :** ouvrir un panneau latéral conservant le planning (recommandé par cohérence et économie de clics) ou une page dédiée (espace supérieur mais contexte perdu). Proposition : détail de la réservation confirmée de Yanis, Pastore 15 h–16 h vendredi 8 janvier fictif, total 60 €, encaissé 0 €, solde 60 €. Référence fictive AF-0007, téléphone masqué, canal téléphone. Séparer clairement confirmation et paiement ; actions Modifier, Annuler, Enregistrer un encaissement, sans effets directs. Respect des droits gérant/collaborateur et des règles/dérogations/motifs/trace, aucun changement métier ni décision Karim.
- **Preuves / impacts :** Figma `2438456472463117176`, quatre frames desktop 1440 × 900, deux captures inspectées, quatre liens relus. Clic sur le seul créneau exemple puis fermeture au planning. Actions métier non câblées, autres états non traités, pas de test lecteur/runtime ou de paiement/envoi réel. [Détail et liens des maquettes](04-ux-ui/README.md#ux-03--consulter-une-réservation-existante--v01--proposé). Historique préservé.
- **Gate / suite :** UX-03 V0.1 PROPOSÉ, aucune version validée pour ce parcours ; UX-01 V1.3 et UX-02 V1.1 validées, UX-02 V1.2-b5 toujours proposée. Valider/challenger ce détail, puis traiter une action à la fois. Confirmation/conflit de création, R2/R5, mobile, paiements conditionnels et cycle 04 ouverts ; aucun READY.
- **Périmètre :** fichier Figma dédié ; index, README UX/UI et journal uniquement sous `projects/arena-5/` sur `docs/arena-5`. Contrôler diff et publication ; stop divergence. Aucun autre projet, main, technique, PR, merge ou Cursor.


## UX-03 · V0.1 — clarification de l'action Enregistrer un encaissement

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, revue du détail · Aibō pilote, ChatGPT mentor. HEAD `cec56776068eb70e3357969d6907b2f1acda6d96`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés. Sources : conception §4 (versements à l'accueil, carte ou espèces, solde net), §5 (droits, journal), UX-03 V0.1.
- **Question :** le pilote juge le premier jet satisfaisant à ce stade et demande quel cas couvre l'action d'encaissement. Cas du socle : le client arrive au centre et règle tout ou partie du match par carte ou espèces ; le personnel enregistre une somme effectivement reçue sur la réservation, pas une nouvelle demande de paiement à distance. Exemple fictif : Yanis, tarif 60 €, initialement 0 € encaissé ; 30 € reçus puis enregistrés, état Partiel, solde 30 € ; après le second versement reçu, état Réglé, solde 0 €. L'acompte à distance, s'il est retenu, est distinct et ne doit pas être enregistré deux fois lorsqu'il est déjà confirmé.
- **Recommandation / impacts :** garder le sens d'enregistrement d'une opération reçue et distinguer l'intégration TPE/paiement en ligne (aucun choix technique ni automatisation supposés). Gérant/collaborateur habilités selon §5 ; trace de chaque versement. Aucun changement de règle, aucun arbitrage Karim ; champs et comportement de l'action à concevoir au moment du parcours dédié. Retour favorable ≠ validation complète UX-03 ; V0.1 PROPOSÉ, Figma inchangé. Journal seul ; R2/R5 et autres réserves inchangées. Aucun READY. Écriture limitée à `projects/arena-5/` sur `docs/arena-5`, aucun autre projet/main/PR/merge/code.


## UX-03 · V1.0 VALIDÉ — consultation et canal d'origine

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, validation ciblée · Aibō pilote, ChatGPT mentor/conception/documentation. HEAD `1521a7166b29e02e6599a329cf6242cdcdb30417`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template consultés. Sources : retour explicite Aibō sur l'agencement et informations du panneau V0.1, demande de stipuler l'origine application, conception §2–6, UX-03 V0.1 et clarification encaissement.
- **Décision Aibō :** panneau de détail validé, canal affiché selon origine, pas un motif. Téléphone / accueil / application (conditionnelle à offre B) ; état du paiement indépendant. Recommandation : canal automatique en ligne et distinction simple à la saisie interne téléphone/accueil, ergonomie de cette saisie à harmoniser avec UX-02 ; aucune nouvelle fonctionnalité commerciale ni modification de règle métier.
- **Preuves / impacts :** Figma `2438458651068720987`, deux variantes alternatives fictives ajoutées (application, clair et sombre), deux captures contrôlées, état téléphone préservé. [Maquettes et règle](04-ux-ui/README.md#ux-03--consulter-une-réservation-existante--v10--validé-consultation-et-canal). Canal accueil documenté sans frame supplémentaire. Pas de test lecteur/runtime, ni flux client réel ou encaissement. Aucun changement de droits, aucun arbitrage Karim.
- **Gate / suite :** UX-03 V1.0 VALIDÉ (consultation seulement), UX-01 V1.3 et UX-02 V1.1 dernières validées, UX-02 V1.2-b5 toujours proposée. Prochaine étape : clic Enregistrer un encaissement. Les actions métier, harmonisation, confirmation/conflit de création, R2/R5, mobile, paiements conditionnels et cycle 04 restent ouverts ; aucun READY.
- **Périmètre :** fichier Figma dédié ; index, README UX/UI, journal uniquement sous `projects/arena-5/` sur `docs/arena-5`, contrôle du diff et publication ; stop divergence. Aucun autre projet, main, technique, PR, merge ou Cursor.


## UX-03 · V1.0 — simplification du canal des réservations internes

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, revue ciblée · Aibō pilote, ChatGPT mentor. HEAD `9cdf25eaa8148a0bca638bdaa2a01d0d152557ce`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés. Sources : retour Aibō sur l'absence de valeur à distinguer téléphone/accueil, UX-03 V1.0 validée, conception §2/§5 (saisie interne et trace auteur distinctes de la réservation autonome).
- **Constat / options :** le pilote juge non nécessaire de distinguer les demandes manuelles par téléphone et accueil et évoque le libellé téléphone pour toutes. Recommandation du mentor : remplacer les deux libellés internes par « Réservation manuelle » (ou « Réservation par le personnel »), en regard de « Réservation via l’application » pour la saisie autonome. « Par téléphone » serait inexact pour une demande en personne. Les distinguer seulement si un besoin démontré exige cette information. La distinction interne/autonome est déjà déterminable par l'origine de création : pas de sélecteur téléphone/accueil ni de nouveau motif obligatoire à introduire pour cette seule fin. Les motifs requis pour blocage, remboursement ou dérogation et la trace auteur/heure demeurent inchangés.
- **Gate / suite :** orientation de simplification exprimée, libellé exact soumis à Aibō avant nouvelle maquette ou évolution UX-03 ; V1.0 dernière version validée, Figma inchangé. Pas de nouvelle règle métier, arbitrage Karim ni modification de périmètre. Journal seul ; R2/R5, autres réserves et parcours encaissement restent ouverts. Aucun READY. Écriture limitée à `projects/arena-5/` sur `docs/arena-5`, aucun autre projet/main/PR/merge/code.


## UX-03 · V1.0 — trois canaux d'origine confirmés

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, validation ciblée · Aibō pilote, ChatGPT mentor. HEAD `181e4b9c0efecc250a585ed3ee9cf2afab0fd335`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés. Sources : UX-03 V1.0 validée, réflexion précédente sur le canal interne, clarification du pilote sur la présence physique (« c'est réservation à l'accueil, non ? ») puis accord explicite « Voilà, très bien ».
- **Décision Aibō :** confirmer les trois origines de V1.0 : « Réservation par téléphone » (appel), « Réservation à l’accueil » (client présent), « Réservation via l’application » (autonomie, offre B conditionnelle). Le personnel choisit simplement téléphone ou accueil lors de la création interne, le canal application est déterminé automatiquement. La proposition de fusion « Réservation manuelle » est écartée. Origine distincte du motif, de l'auteur et du mode de paiement ; ne pas déduire téléphone sur une saisie à l'accueil.
- **Impacts / gate :** réaffirmation sans modification du contenu V1.0 ; aucune nouvelle version ni nouvelle maquette nécessaire. Figma inchangé, journal seul ; harmoniser la saisie du canal dans UX-02 avant réalisation, sans imposer de champ motif supplémentaire. Prochaine étape Enregistrer un encaissement ; autres réserves et R2/R5 ouvertes. Aucun READY, aucun arbitrage Karim ni modification de périmètre. Écriture limitée à `projects/arena-5/` sur `docs/arena-5`, aucun autre projet/main/PR/merge/code.


## UX-04 · V0.1 PROPOSÉ — enregistrement d'un encaissement à l'accueil

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, premier jet ciblé · Aibō pilote, ChatGPT mentor/conception/documentation. HEAD `28464332006d7aec2d7c1b0619f4ef5f80e32cce`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template consultés. Sources : conception §4–5 et CA-07, architecture DAF-03/05, UX-03 V1.0 validée et clarification encaissement, GO Aibō.
- **Question / options :** réutiliser le panneau latéral (recommandé) ou ajouter modal/page (complexité superflue). Proposition : montant réellement reçu, mode carte/espèces, aperçu du solde, validation explicite, retour au détail actualisé et bandeau temporaire de cinq secondes (à valider). Exemple 30 € sur 60 € de Yanis, statut Partiel, solde 30 €, réservation Confirmée. Aucun débit bancaire, aucun motif supplémentaire ou choix TPE ; garde-fous proposés sur montant, solde, habilitation, doublon, conflit et régularisation. Traçabilité auteur/heure/référence/montant/mode, droits gérant et collaborateur ; pas de nouvelle règle commerciale.
- **Preuves / impacts :** Figma `2438464054160512083`, quatorze frames, quatre captures contrôlées et 34 interactions relues ; [maquettes et limites](04-ux-ui/README.md#ux-04--enregistrer-un-encaissement-à-laccueil--v01--proposé). UX-03 historique préservée. Simulation d'une valeur fixe, des deux modes, du retour sans versement et du succès partiel ; répétition, paiement intégral, erreurs, lecteur et runtime non testés/non câblés. Aucun paiement/notification réel. Le solde intégral relève de la même règle métier ; ergonomie dédiée à qualifier, pas de nouveau besoin.
- **Gate / suite :** UX-04 V0.1 PROPOSÉ, aucun jet validé pour encaissement. Revue Aibō avant suite ; autre action ensuite. UX-03 V1.0, UX-01 V1.3 et UX-02 V1.1 validées, V1.2-b5 proposée. R2/R5, autres réserves et cycle 04 non clôturés, aucun READY ni arbitrage Karim.
- **Périmètre :** fichier Figma dédié ; index, README UX/UI, journal uniquement sous `projects/arena-5/` sur `docs/arena-5`. Contrôler diff et publication ; stop divergence. Aucun autre projet, main, technique, PR, merge ou Cursor.


## UX-04 · V0.1 — clarification de la validation du versement

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, revue ciblée · Aibō pilote, ChatGPT mentor. HEAD `056dbc682b3695fee66f47b400435dc00a0f6faa`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés. Source : retour Aibō « C'est très bien » sur le formulaire, puis question sur l'emplacement de la validation ; UX-04 V0.1, frames 73:2454/73:2778 et 73:3997/73:4321.
- **Clarification :** l'aperçu simplifié dans le chat omettait le pied du panneau. La maquette Figma contient déjà « Annuler » à gauche et « Enregistrer » à droite, fixe en bas. Enregistrer grisé sans saisie admissible et mode choisi, activé lorsque ces conditions sont réunies. Seul le clic Enregistrer effectue la demande d'enregistrement (confirmation de succès après persistance), jamais la simple saisie ; Annuler ou × revient au détail sans enregistrer. Aucun ajout de second bouton de validation ni nouvelle confirmation intermédiaire proposée.
- **Gate :** retour favorable, question en cours de clarification ; aucune validation globale inférée, UX-04 V0.1 PROPOSÉ, Figma inchangé. Journal seul modifié. Solde intégral et cas d'erreur restent à examiner, R2/R5 inchangées. Aucun READY, aucune action réelle. Écriture limitée à `projects/arena-5/` sur `docs/arena-5`, aucun autre projet/main/PR/merge/code.


## UX-04 · V1.0 VALIDÉ — versement partiel et retour de succès

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, validation ciblée · Aibō pilote, ChatGPT mentor. HEAD `a24e5e4ecab9d63469431426749dd70c0820104b`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés, routage/template consultés. Sources : clarification du bouton Enregistrer, UX-04 V0.1 et reformulation/accord explicite du pilote (« Très bien. Ouais c'est bon »).
- **Décision Aibō :** valider le formulaire d'encaissement, aperçu du solde, Annuler/Enregistrer, retour au détail actualisé et bandeau de succès 30 € ; cas nominal partiel. 60 € total, 30 € encaissés, solde 30 €, statut Partiel, réservation inchangée. Principe temporaire validé, durée cinq secondes toujours proposée. Aucune validation complète du cycle ou de la réalisation.
- **Preuves / impacts :** snapshot Figma `2438472008447313458` sans modification des frames, [validation et liens](04-ux-ui/README.md#ux-04--enregistrer-un-encaissement-à-laccueil--v10--validé-versement-partiel). Prototype et limites V0.1 préservés ; aucune opération réelle, lecteur/runtime non testés. Aucun changement de règle, droit, périmètre commercial ou arbitrage Karim.
- **Gate / suite :** UX-04 V1.0 VALIDÉE (versement partiel) ; prochain jet règlement intégral/répété et erreurs à qualifier. UX-01 V1.3, UX-02 V1.1, UX-03 V1.0 restent validées ; confirmation et conflit UX-02 V1.2-b5 proposés, harmonisation canal, R2/R5, mobile, paiements conditionnels et cycle 04 non clôturés, aucun READY.
- **Périmètre :** fichier Figma dédié ; index, README UX/UI, journal uniquement sous `projects/arena-5/` sur `docs/arena-5`. Contrôler diff et publication ; stop divergence. Aucun autre projet, main, technique, PR, merge ou Cursor.


## UX-04 · V1.1-b1 PROPOSÉ — règlement intégral après versement partiel

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, évolution ciblée · Aibō pilote, ChatGPT mentor. HEAD `cec7836750fbeb45256a3bc53d5cbb7d8a08eaf8`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés ; routage/template et sources projet consultés. GO Aibō pour la prochaine étape, sans validation anticipée du résultat.
- **Question / sources :** UX-04 V1.0 validée, UX-03 V1.0, conception §4/CA-07, architecture fonctionnelle. Comment présenter un paiement intégral après versements fractionnés ?
- **Options / recommandation :** conserver un bouton grisé vs retirer l'action lorsque reste à payer = 0 €. Recommandation : retirer le bouton (inutile, évite l'ambiguïté), badge Réglé vert, détail total/encaissé/solde et actions de réservation préservés. Réutiliser formulaire validé, aperçu du zéro, retour sur détail et bandeau temporaire cohérent, placé directement sous les montants ; pas de nouvelle étape ni sur-architecture. Réservation Confirmée indépendante de l'état financier. Pas d'arbitrage commercial.
- **Preuves / impacts :** Figma `2438469946834962770`, quatorze frames et 34 interactions relues, quatre captures contrôlées ; [maquettes et limites](04-ux-ui/README.md#ux-04--enregistrer-un-encaissement-à-laccueil--v11-b1--proposé-règlement-intégral). Version V1.0 inchangée, nouveau départ depuis clone du détail partiel. 60 € total, 30 € déjà encaissés, second versement 30 €, solde 0 €, Réglé. Paiement simulé, aucun mouvement réel ; lecteur/runtime non testés, saisie fixe. Formulaire annulé revient au détail partiel. Bandeau 5 secondes proposé, durée non validée. Pas de nouveau besoin, budget ou dette structurante.
- **Gate / suite :** V1.1-b1 PROPOSÉ, dernière validée V1.0. Revue Aibō du règlement intégral puis garde-fous : montants incohérents, double soumission, conflit et persistance ; modification de réservation ensuite. R2/R5, confirmation/conflit de création, harmonisation canal, paiements conditionnels et mobile restent ouverts. Cycle 04 non clôturé, aucun READY ni arbitrage Karim.
- **Périmètre :** Figma dédié ; index, UX/UI et journal uniquement sous `projects/arena-5/` sur `docs/arena-5`. Contrôle diff et publication ; stop divergence. Aucun autre projet, main, technique, PR, merge ou Cursor.


## UX-04 · V1.1-b2 PROPOSÉ — retour planning et réouverture à solde nul

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, clarification/continuité ciblée · Aibō pilote, ChatGPT mentor. HEAD `f5adfc92253f714ec8240a7aa80a0e7e2602ec56`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés. Sources : conception §4/CA-07, architecture, UX-03 V1.0, UX-04 V1.0/V1.1-b1 et question Aibō sur le retour au créneau après encaissement.
- **Constat / recommandation :** le jet b1 affichait Réglé et masquait le bouton mais la fermeture renvoyait au planning historique non relié au détail réglé. Compléter le clic de réouverture. Persister l'encaissement avant succès, relire les données actuelles au détail ; bandeau éphémère, non rejoué à la réouverture ; bouton absent à 0 €, réapparaît si un nouveau solde dû résulte d'une opération autorisée. Garder la date, le créneau Réservé et les actions métier. Ni nouvelle page ni couleur dans le planning.
- **Preuves / impacts :** Figma `2438470367765547577`, 6 frames, 8 interactions relues, 3 captures contrôlées ; [parcours et limites](04-ux-ui/README.md#ux-04--v11-b2--proposé--retour-planning-et-réouverture-après-règlement). Simulation à partir du succès à 30 €, même réservation à 60/60/0, × possible avant ou après le délai, retour au planning et réouverture sans bandeau/CTA. V1.1-b1 et V1.0 préservées ; pas de données réelles ni test de persistance, pas de raccord des anciens jet/formulaire, aucun runtime ni paiement réel.
- **Gate / suite :** V1.1-b2 PROPOSÉE ; V1.0 dernière VALIDÉE limitée au partiel. Demander revue du parcours ; cas d'erreur, concurrence/double soumission, persistance puis modification. Pas de nouveau périmètre, pas d'arbitrage Karim, R2/R5 et cycle 04 inchangés ; aucun READY.
- **Périmètre :** Figma dédié ; index UX/UI et journal sous `projects/arena-5/` sur `docs/arena-5`. Aucun autre projet/main/PR/merge/code/Cursor. Contrôler diff et publication ; stop divergence.


## UX-04 · V1.1 VALIDÉ — règlement intégral et réouverture

- **Date / rôle :** 29 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, validation ciblée · Aibō pilote, ChatGPT mentor. HEAD `4c62f341407087fb415495819b024070414196c0`, main `849d08b26267a615c0f2a285fbb4fd4948cf3dbc` contrôlés ; routage/template et sources projet consultés.
- **Décision Aibō :** « Ouais, voilà, là c'est très bien, c'est bon. Là je valide. » Valide le règlement intégral et la logique permanente du détail après disparition du bandeau, retour au planning même date, réouverture à 60/60/0 sans bouton ni bandeau et réapparition de l'action si nouveau solde dû autorisé. Les états métier et financier restent séparés. Validation du parcours nominal, sans nouveau périmètre ni changement de règles ; durée exacte du bandeau encore proposée.
- **Preuves / impacts :** snapshot Figma `2438486081949163189`, six frames et huit liens du retour relus, visuels inchangés ; [V1.1-b1 et b2, historique et limites](04-ux-ui/README.md#ux-04--v11--validé--règlement-intégral-et-réouverture). Validation de conception et non de réalisation ; segments Figma séparés, aucune persistance réelle, aucun paiement ni notification.
- **Gate / suite :** V1.1 VALIDÉE (partiel, intégral et réouverture nominaux) ; jets b1/b2 conservés. Garde-fous encaissement à qualifier (montants invalides, doublon, conflit et persistance), puis modification de réservation. Cycle 04 ouvert, UX-02 V1.2-b5 et R2/R5 inchangés, aucun READY ni arbitrage Karim.
- **Périmètre :** index, UX/UI et journal sous `projects/arena-5/` sur `docs/arena-5`, snapshot Figma dédié. Aucun autre projet/main/PR/merge/code/Cursor. Contrôler diff et publication ; stop divergence.


## UX-04 · V1.2-b1 PROPOSÉ — garde-fous d'encaissement

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, évolution ciblée · Aibō pilote, ChatGPT mentor. HEAD `eda1af061d4412bdc829bdd599ee56a4980525de`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés. Main a avancé depuis `849d08b` (33 commits sfia-studio-next ; comparaison et sources de méthode relues, aucun impact identifié sur branche Arena 5 ni routage/template). Aucun changement concurrent de la branche d'exercice.
- **Sources / question :** conception §4/CA-07, architecture Gestion des paiements, UX-04 V1.1 validée, garde-fous V0.1 et GO de progression du pilote. Prévenir saisie incorrecte, double soumission, conflit de solde, enregistrement non confirmé.
- **Options / recommandation :** même formulaire avec états contextuels plutôt que modales/pages additionnelles. Contrôle montant et habilitation, attente bornée et opération unique, solde actualisé lors d'un conflit, alerte et vérification avant toute reprise en cas de réponse inconnue. Distinguer paiement physique reçu et enregistrement ; pas de re-débit, faux succès, falsification du montant ni remboursement automatique. Les choix détaillés de régularisation et la preuve de récupération restent à qualifier. Aucune règle commerciale nouvelle.
- **Preuves / impacts :** Figma `2438784806600108839`, 8 frames statiques, quatre captures contrôlées, [maquettes et critères](04-ux-ui/README.md#ux-04--v12-b1--proposé--garde-fous-dencaissement). Interactions historiques retirées des clones uniquement ; aucune preuve de fonctionnement réel. Vue nominale V1.1 préservée. La réalisation devra garantir contrôles, unicité, persistance, concurrence et récupération ; aucun choix de stack.
- **Gate / suite :** V1.2-b1 PROPOSÉE, V1.1 dernière VALIDÉE (nominal). Revue Aibō puis UX-05 ; R2/R5 et autres réserves demeurent ouvertes, cycle 04 ouvert, aucun READY ni arbitrage Karim.
- **Périmètre :** Figma dédié ; index, UX/UI et journal sous `projects/arena-5/` sur `docs/arena-5`. Aucun autre projet/main/PR/merge/code/Cursor. Contrôler diff et publication ; stop divergence.


## UX-04 · V1.2 VALIDÉ — garde-fous d'encaissement

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, validation ciblée · Aibō pilote, ChatGPT mentor. HEAD `158f7273ce547d13ae0d17937b335874ceafc4b0`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage/template et sources projet consultés.
- **Décision Aibō :** « ok go » après demande explicite de validation des quatre protections avant UX-05. Validation du jet V1.2-b1 : montant invalide, double clic/rejeu, concurrence et résultat incertain ; distinction paiement reçu/enregistrement, vérification et absence de nouveau débit. V1.1 nominale conservée. Aucun élargissement.
- **Preuves / réserves :** snapshot Figma `2438814372083598284`, huit maquettes statiques préservées, [validation UX](04-ux-ui/README.md#ux-04--v12--validé--garde-fous-dencaissement). Pas de recette technique ni persistance, reprise/régularisation à prouver ; durée exacte du bandeau ouverte. Aucun changement de règle commerciale.
- **Gate / suite :** UX-04 V1.2 VALIDÉE en conception ; V1.2-b1 préservée. UX-05 ouvert sous AF-01/CA-37, R2/R5 inchangées, cycle 04 ouvert, aucun READY. Périmètre Figma et documentation exclusivement `projects/arena-5/` sur `docs/arena-5`, aucun autre projet/main/PR/merge/code/Cursor.


## UX-05 · V0.1 PROPOSÉ — modifier une réservation (cas nominal)

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, premier jet ciblé sur le socle commun · Aibō pilote, ChatGPT mentor. HEAD `d6b8551a45d630f72730f69b06c19f57c3832618`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage/template et sources projet consultés. Continuité du travail après validation UX-04 V1.2, aucun nouvel arbitrage métier.
- **Question / sources :** conception §4/CA-06/12/22/23/37, AF-01 V1.0, UX-03 V1.0 et UX-04 V1.2 validées. Déplacer une réservation vers un créneau compatible disponible, sans créer un autre dossier.
- **Options / recommandation :** panneau latéral prérempli (A, recommandé : continuité, simplicité) plutôt qu'une page supplémentaire (B). Cas fictif choisi par ChatGPT : AF-0007, Pastore, 8 janvier, 15–16 h vers 16–17 h, 60/60/0 € inchangés. Bouton désactivé sans changement ; annulation avant confirmation sans effet, recontrôle de disponibilité, mise à jour après succès, retour planning, bandeau temporaire, conservation du choix si le sélecteur est rouvert. Même référence/client/canal et paiements. Notification et historique selon règles existantes.
- **Preuves / impacts :** snapshot Figma `2438809042560646932`, 16 frames, 8 par thème ; interactions nominales relues et captures contrôlées. [Parcours, liens maquettes et critères](04-ux-ui/README.md#ux-05--v01--proposé--modifier-une-réservation-cas-nominal). Prototype uniquement 16–17 h, autres commandes statiques ; pas de recette fonctionnelle réelle ni choix technique. Aucun autre écran historique modifié. Pas de nouvelle règle commerciale.
- **Gate / suite :** UX-05 V0.1 PROPOSÉE, aucune UX-05 validée ; Aibō arbitre le parcours avant approfondissement. Cas tarif/dates/terrains/durées, acompte conditionnel, délai/dérogation, concurrence et résultat incertain encore à traiter ; durée du bandeau non validée. R2/R5 et autres réserves inchangées. Cycle 04 ouvert, aucun READY ni arbitrage Karim.
- **Périmètre :** Figma Arena Five et index, UX/UI, journal sous `projects/arena-5/` sur `docs/arena-5`. Aucun autre projet/main/PR/merge/code/Cursor. Vérifier diff/HEAD, stop sur divergence.


## UX-05 · V1.0 VALIDÉ — modification nominale

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, validation ciblée · Aibō pilote, ChatGPT mentor. HEAD `c6438e5ab615575c4ccf59c5f10ce22560f2ee31`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage/template et sources projet consultés.
- **Décision Aibō :** « ok go » à la demande de validation du formulaire et de la fluidité du parcours nominal. Valide la V0.1 pour un déplacement vers un créneau disponible à prix inchangé, retour au planning et réouverture avec solde et référence conservés ; la durée exacte du bandeau reste ouverte. Aucune validation des autres cas.
- **Preuves / réserves :** snapshot Figma `2438817830618062000` (16 frames inchangées), [V0.1](https://github.com/mcleland147/sfia-workspace/commit/c6438e5ab615575c4ccf59c5f10ce22560f2ee31), [validation UX](04-ux-ui/README.md#ux-05--v10--validé--modification-nominale). Prototype sans recette runtime, aucun paiement ni notification réelle.
- **Gate / suite :** V1.0 VALIDÉE pour le nominal. V0.1 préservée. Cas de changement tarifaire à proposer, R2/R5 et autres réserves inchangées, cycle 04 ouvert, aucun READY.
- **Périmètre :** Figma Arena Five et index, UX/UI, journal sous `projects/arena-5/` sur `docs/arena-5`. Aucun autre projet/main/PR/merge/code/Cursor.


## UX-05 · V1.1-b1 PROPOSÉ — prolongation et augmentation du prix

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, évolution bornée du panneau validé · Aibō pilote, ChatGPT mentor. HEAD `72424d4b1707a3c3f95c8816395077e5d86653db`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage/template et sources projet consultés ; GO précédent limité au nominal/progression.
- **Question / sources :** conception §3/4, CA-07/37, AF-01 V1.0, UX-05 V1.0 et UX-04 V1.2 validées. Comment traiter une hausse de prix après encaissement intégral de l'ancien montant ?
- **Options / recommandation :** garder le même formulaire, recalculer et conserver les versements (A), plutôt que forcer un paiement préalable (B, règle métier supplémentaire non prévue hors acompte). Cas choisi par ChatGPT : 15–16 h → 15–17 h Pastore, une heure supplémentaire libre, 60 €/h, total 120 €, 60 € encaissés, solde 60 €. Créneau initial couvert par la même réservation ; ne pas créer un deuxième dossier. Encaissement non automatique, actions existantes réutilisées, notification et journal après succès.
- **Preuves / impacts :** snapshot Figma `2438807878638098406` ; 12 frames, 24 liens relus, quatre captures ; [maquettes et critères](04-ux-ui/README.md#ux-05--v11-b1--proposé--prolongation-et-augmentation-du-prix). La fiche affiche Confirmée et Partiel ; l'action d'encaissement redevient visible (non interactive dans ce segment). Pas de paiement ou notification, ni preuve runtime. V1.0 préservée.
- **Gate / suite :** V1.1-b1 PROPOSÉE ; V1.0 dernière VALIDÉE. Revue Aibō puis baisse tarifaire (excédent à qualifier), variantes et protections ; aucun nouveau périmètre ni arbitrage Karim ; R2/R5 et autres réserves inchangées, cycle 04 ouvert, aucun READY. Contrôler diff et publication, stop sur divergence.
- **Périmètre :** Figma Arena Five et index, UX/UI, journal sous `projects/arena-5/` sur `docs/arena-5`. Aucun autre projet/main/PR/merge/code/Cursor.


## UX-05 · V1.1 VALIDÉ — prolongation et augmentation du prix

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, validation ciblée · Aibō pilote, ChatGPT mentor. HEAD `4274dc5a4c83d7f9d57c668a9e9c978c22d9c9f6`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage/template et sources projet consultés.
- **Décision Aibō :** « ok go » à la demande de validation du cas de hausse avant le trop-perçu. Valide V1.1-b1 : prolongation compatible, total 120 €, encaissé 60 €, solde 60 €, même réservation confirmée, statut Partiel, action d'encaissement visible, retour au planning. Pas de paiement automatique ni changement de politique commerciale ; durée du bandeau ouverte.
- **Preuves / réserves :** snapshot Figma `2438819221621580675` (12 frames préservées), [jet V1.1-b1](https://github.com/mcleland147/sfia-workspace/commit/4274dc5a4c83d7f9d57c668a9e9c978c22d9c9f6), [validation UX](04-ux-ui/README.md#ux-05--v11--validé--prolongation-et-augmentation-du-prix). Pas de recette runtime, bouton d'encaissement non raccordé dans ce segment.
- **Gate / suite :** UX-05 V1.1 VALIDÉE (nominal et hausse) ; V1.0/V1.1-b1 préservées. Baisse tarifaire et traitement d'excédent à qualifier, aucune décision anticipée. R2/R5 et autres réserves inchangées, cycle 04 ouvert, aucun READY.
- **Périmètre :** Figma Arena Five et index, UX/UI, journal sous `projects/arena-5/` sur `docs/arena-5`. Aucun autre projet/main/PR/merge/code/Cursor.


## UX-05 · V1.2-b1 PROPOSÉ SOUS RÉSERVE — réduction et trop-perçu

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, évolution bornée avec question métier ouverte · Aibō pilote, ChatGPT mentor. HEAD `6e042e71d0e03d471cd6326dd8e95cc0aea5c970`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage/template, cadrage/entretiens/conception/architecture relus. Validation V1.1 distincte ; GO pendant production = poursuite, pas validation du résultat inédit ni arbitrage de Karim.
- **Question / sources :** conception §3/4/5/6 (tarifs, recalcul, report des sommes et droits), AF-01 V1.0 et domaine Paiements. Politique de trop-perçu non définie pour une réservation active ; règles d'annulation/acompte non transposées. Cas choisi : 15–17 h payé 120 € → 15–16 h 60 € ; excédent 60 €, aucun solde dû, libération après succès.
- **Options / recommandation :** A remboursement du différentiel puis enregistrement effectif par personnel habilité, proposé sous réserve ; B remboursement automatique (intégration et risques), C avoir (nouveau périmètre). Distinguer modification confirmée et remboursement réussi, préserver encaissements historiques. Réutiliser panneau et rubrique existants ; aucune écriture financière automatique. Si A retenue : statut Trop-perçu et À rembourser 60 €, puis Réglé après retour effectif de 60 €. Motif obligatoire, trace auteur/date/heure/référence, prévenir après résultat constaté, éviter doublons et traiter l'incertitude.
- **Preuves / impacts :** snapshot Figma `2438812160192571401`, 12 frames, 24 liens relus, quatre captures ; [maquettes et critères](04-ux-ui/README.md#ux-05--v12-b1--proposé-sous-réserve--réduction-et-trop-perçu). Action de remboursement non interactive et état après remboursement non maquetté ; pas de preuve runtime, transaction ni notification réelle. V1.1 préservée. Aucun changement de règle source.
- **Réserve métier nouvelle à restituer :** Karim doit arbitrer remboursement du différentiel à la baisse, mode et destinataire (dont versements fractionnés) ; le GO d'Aibō n'est pas cette décision. Stocker la question ouverte sans transformer la recommandation en règle. Réserve limitée à la baisse avec excédent ; socle et autres parcours non bloqués. R2/R5 inchangées.
- **Gate / suite :** V1.2-b1 PROPOSÉE SOUS RÉSERVE, V1.1 dernière VALIDÉE. Revue du pilote, arbitrage Karim avant figement du mécanisme, puis conception du traitement ou report avec réserve. Cycle 04 ouvert, aucun READY. Aucun autre projet/main/PR/merge/code/Cursor ; Figma et index, UX/UI, journal sous `projects/arena-5/` sur `docs/arena-5`. Contrôler diff et publication, stop divergence.


## UX-05 · V1.2 VALIDÉ SOUS RÉSERVE — présentation du trop-perçu

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 04 UX/UI · Standard, validation ciblée · Aibō pilote, ChatGPT mentor. HEAD `44f10f155e86e2e864df3498630b4cb7e7a0160f`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés et sources relues.
- **Décision Aibō :** « Là je valide la dernière. » Validation du jet V1.2-b1 pour l'UX de réduction, affichage de l'excédent, retour au planning et action de remboursement proposée, **sous réserve** de confirmation de la règle et des modalités par Karim. Ne valide aucun remboursement effectif, automatisation ou avoir ; V1.1 nominal/hausse acquis.
- **Preuves / réserves :** snapshot Figma `2438818662753835401` ; [jet V1.2-b1](https://github.com/mcleland147/sfia-workspace/commit/44f10f155e86e2e864df3498630b4cb7e7a0160f) préservé. 12 frames inchangées, aucune recette runtime. R2/R5 et question de trop-perçu à restituer.
- **Gate :** UX-05 V1.2 VALIDÉE SOUS RÉSERVE, V1.1 préservée ; remboursement non interactif, aucune validation globale du cycle 04.

## DUX-01 · VALIDÉ — pause UX/UI et trajectoire d'architecture progressive

- **Décision Aibō — 30 décembre 2026 :** stopper temporairement la maquettisation exhaustive, capitaliser sur les parcours validés, définir l'architecture technique par domaines fonctionnels avec une fiche dédiée par écran, puis avancer progressivement par parcours. Revenir aux maquettes lors de leur qualification, sans anticiper toutes les variantes. Le cycle 04 est SUSPENDU et NON CLÔTURÉ. Aucun DESIGN READY global ; [état et réserves](04-ux-ui/README.md#dux-01--validé--suspendre-uxui-et-progresser-par-domaine).
- **Qualification / impact :** autorisation de concevoir le cycle 06 Architecture technique (template §4.1, routage §6.4), sans attendre la totalité du cycle 04. Préserver domaines AF-01/DAF-05, contraintes projet et décisions, backlog cycle 05 et gates spécifiques avant réalisation. Socle commun/planning lecture non bloqués pour le cadrage ; pas de GO code, pas de choix d'architecture ou de persistance entériné. Les réserves UX-02, droits, mobile, R2/R5, trop-perçu et autres parcours restent visibles et conditionnent leurs lots respectifs.
- **Suite :** jet V0.1 de cadrage architecture technique, découpage et dépendances, fiche de l'écran planning, préparation des futurs arbitrages structurants. Un seul chantier actif à la fois, UX reprise ciblée. Périmètre strict `projects/arena-5/` sur `docs/arena-5`, fichier Figma dédié ; aucun autre projet/main/PR/merge/code/Cursor.


## AT-01/AT-03 · V0.1 PROPOSÉ — socle technique et découpage progressif

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Standard (cadrage logique, aucun arbitrage structurant) · Aibō pilote, ChatGPT mentor. HEAD `f76ae763e9d6b9fa66b5c0dc5816482d029a8df4`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage §6.4–6.6, template, Engineering Principles, Repository Blueprint, Decision Engine, Rules and Guardrails, Architecture Standards, Knowledge Layer et ressources candidates lus en lecture seule ; Studio N/A.
- **Question / sources :** DUX-01, AF-01/DAF-05 trois domaines et fonctions transverses, conception V0.2 et UX-01 V1.3. Éviter la maquettisation exhaustive, organiser chaque domaine en fiches écran et livrer progressivement des parcours utiles. Budget 4–5 k€ envisagé, un mois souhaité, maintenance ponctuelle ; A/B et acompte non arbitrés commercialement.
- **Options / recommandation :** découpe logique des trois domaines dans une solution partagée, sans microservices ni stockage séparé imposés ; comparer application modulaire avec persistance transactionnelle et backend géré/low-code selon contraintes, coûts, concurrence, droits et réversibilité. Ne pas sélectionner stack, DB, auth ou hébergement par défaut. Une fiche écran ≠ une route ni un incrément technique autonome ; privilégier un résultat utilisateur, incluant socle et dépendances, avec sous-cycles bornés avant livraison.
- **Livrables / impacts :** [architecture V0.1](05-technical-architecture/README.md), [domaine Planning](05-technical-architecture/domaines/planning-reservations/README.md), [PL-01 planning journalier](05-technical-architecture/domaines/planning-reservations/ecrans/planning.md). Première proposition centrée sur la lecture du planning en clair/sombre ; sources Figma explicites, flux logique, données et droits, erreurs et critères. Les autres fiches sont listées mais pas créées à vide. Pas de refonte source UX/AF, pas de payload API ni code. La consultation n'attribue rien ; contrôles de concurrence à qualifier avant écritures.
- **Gate / suite :** Architecture V0.1 PROPOSÉE, AT-02/04 NEEDS ARBITRATION avant delivery, aucun COMPLETE ni DELIVERY READY, cycle 04 suspendu non clôturé. Aibō revoit découpage/ordre de travail puis choix structurants documentés et gates Morris applicables ; profil Critical justifié pour l'arbitrage structurant, non automatique pour ce premier jet. Préparer backlog du lot, autorisations, contrat visuel, QA, exécution technique séparée après GO. R2/R5, trop-perçu, UX-02 et mobile demeurent ouverts ; pas de blocage pour le cadrage du planning en lecture, pas de généralisation à tous les lots.
- **Périmètre :** index et journal, nouveau dossier `05-technical-architecture/` sous `projects/arena-5/` sur `docs/arena-5`. Aucun autre projet/main/méthode/code/PR/merge/Cursor. Review pack via contenus et diff GitHub, stop si divergence.


## AT-02 · ADR-001 V0.1 PROPOSÉ — socle technique commun

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical (qualification stack/persistance/sécurité structurante, aucune exécution) · Aibō pilote, ChatGPT mentor. HEAD `5aa7fea9f5688ef634e67519f0efcc8b871cfdd0`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés et références méthode consultées en lecture seule. Studio N/A.
- **Question / sources :** GO du pilote pour avancer après le jet V0.1 ; DUX-01, AF-01/DAF-05, conception V0.2, UX-01 V1.3, AT-01/03. Comparer socle commun pour trois terrains, budget 4–5 k€, un mois souhaité et interventions ponctuelles. Le GO autorise l'étude, ne valide ni le jet d'architecture complet ni la stack.
- **Options / arguments :** T1 Next.js/TypeScript, PostgreSQL indépendant, Better Auth (intégration et maintenance propres) ; T2 même application, Supabase PostgreSQL et Auth gérés. Critères identiques : effort, coûts, intégrité, permissions, réversibilité, délai et exploitation. Préférer T2 pour petite structure, en gardant logique métier serveur et garantie transactionnelle DB. Documentation officielle fournisseurs consultée ; tarif Pro indicatif 25 USD/mois de base, hors hébergement applicatif et frais variables, sans engagement. Ne pas déduire d'offre commerciale de l'option technique. Aucun choix arrêté.
- **Livrables / impacts :** [ADR-001 V0.1](05-technical-architecture/adr/adr-001-socle-technique.md), [architecture V0.2](05-technical-architecture/README.md) et index mis à jour. V0.1 d'architecture préservée par le commit précédent. Modèle occupation active unique/transaction multi-heures candidat, aucun schéma physique décidé. Pas de changement aux sources métier/UX. Aucun provisionnement, code, test, compte réel ni règlement.
- **Réserves / suite :** gate humain explicite pour décision T1/T2 ; autorité compétente avant choix structurant effectif sur dépôt partagé. Préparer modèle minimal, stratégie d'accès/migrations, Auth et droits, environnement et coût total, preuves QA, backlog puis GO delivery distinct. AT-04, R2/R5, UX-02 et trop-perçu restent ouverts. **Verdict : PROPOSÉ / NEEDS ARBITRATION**, aucun COMPLETE/READY.
- **Périmètre et revue :** uniquement index, journal, vue technique et ADR dans `projects/arena-5/` sur `docs/arena-5`. Aucun autre projet/main/méthode/PR/merge/Cursor. Contrôler diff et contenus GitHub avant mise à jour de la ref ; arrêt si divergence.


## AT-02 · ADR-001 V1.0 VALIDÉ — socle de travail T2

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical, validation de l'orientation structurante pour l'exercice · Aibō pilote, ChatGPT mentor. HEAD `1edb9d8fbd2f5a4d7c85cb076c1fdfdf861f27dc`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, méthode et sources relues. Studio N/A.
- **Décision Aibō :** « je valide go », en réponse au choix T2 Next.js + Supabase comme socle de travail avant architecture des données. Retenir Next.js/TypeScript, PostgreSQL et Auth managés Supabase, logique métier serveur modulaire. T1 non retenue pour l'exercice. [Jet ADR-001 V0.1](https://github.com/mcleland147/sfia-workspace/commit/1edb9d8fbd2f5a4d7c85cb076c1fdfdf861f27dc) conservé.
- **Portée / impacts :** [ADR-001 V1.0](05-technical-architecture/adr/adr-001-socle-technique.md), vue globale V0.3 PROPOSÉE, index. Autorise l'étude de l'architecture des données, pas de validation de l'architecture entière, de modèle physique, config droits, hébergement, souscription, choix commercial ni code. Morris garde ses gates pour acte structurant sur dépôt partagé, aucun impact méthode/Studio.
- **Réserves / suite :** modèle minimal et règles d'intégrité, détails accès/persistance et Auth/droits, coûts/AT-04, contrat visuel et backlog avant GO delivery distinct ; R2/R5, UX-02 et trop-perçu ouverts. Verdict : socle de travail VALIDÉ, architecture en cours, aucun READY. Revue via diff et contenus GitHub. Périmètre strict `projects/arena-5/` sur `docs/arena-5`, aucun autre projet/main/PR/merge/Cursor.


## AT-06 · Modèle de données V0.1 PROPOSÉ — créneaux et occupations

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical, modèle central et concurrence (qualification documentaire) · Aibō pilote, ChatGPT mentor. HEAD `8f3be951988ea0cb974a7623aac3946693798f9f` (ADR-001 V1.0), main `c3f8895804ab0df784f16fe27775430e6e675355` ; méthode et sources relues. Studio N/A.
- **Question / sources :** GO de progression du pilote après validation ciblée T2 ; modèle métier à sept objets, conception V0.2 §2–7, AF/UX et PL-01. Comment représenter les heures en PostgreSQL sans complexifier tout le modèle ni dupliquer la disponibilité ? Préserver règles métier et progression par domaine/parcours.
- **Options / recommandation :** D1 précréer toutes les heures (gestion d'horizon et états) ; D2 déduire heures depuis ouverture et stocker uniquement allocations de réservation/blocage, avec unicité (terrain, heure) et transactions multi-heures. D2 recommandée pour trois terrains, départs heure pleine, maintenance limitée. Préserver les dossiers/historique, ne pas supprimer occupations historiques par seule expiration du temps, invariants cohérence et XOR. R2 (retenues, déplacement avec acompte) à détailler ultérieurement, aucun schéma physique ou règle supplémentaire décidé. Pas de prix, coordonnées réelles, test, API ni code.
- **Livrables / impacts :** [modèle V0.1](05-technical-architecture/modele-donnees.md), [architecture V0.4](05-technical-architecture/README.md), index, [domaine Planning](05-technical-architecture/domaines/planning-reservations/README.md) et [PL-01](05-technical-architecture/domaines/planning-reservations/ecrans/planning.md) reliés sans validation de ces derniers. Première vue relationnelle centrée planning, tables utiles par incrément, paiement et transverses conservés sans schéma détaillé. Les critères CA-01/02/37 et PL-01-CA1–5 demeurent attendus, pas testés.
- **Gate / suite :** modèle V0.1 PROPOSÉ / NEEDS ARBITRATION, choisir principe D1/D2 puis modèle minimal, contrats accès/données/Auth et droits, environnement et coût AT-04, backlog et GO distinct. R2/R5, UX-02 et trop-perçu ouverts. Aucune clôture/READY ; aucune évolution de méthode/Studio. Périmètre `projects/arena-5/` sur `docs/arena-5` exclusivement, diff/contenus et ref contrôlés avant publication, aucun code, Cursor, PR, merge ou autre projet.


## AT-06 · Modèle de données V1.0 VALIDÉ — principe D2 uniquement

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical, décision de représentation centrale pour l'exercice · Aibō pilote, ChatGPT mentor. HEAD `b4a52145825baf15e0b97278a99ad241c3381a27`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, sources et routage relus. Studio N/A.
- **Décision Aibō :** « je valide d2 », en réponse au choix calcul des heures ouvertes depuis la configuration et stockage des seuls créneaux attribués. D2 retenue comme principe, D1 écartée ; [jet V0.1](https://github.com/mcleland147/sfia-workspace/commit/b4a52145825baf15e0b97278a99ad241c3381a27) conservé. Aucune validation implicite des tables, DDL, migrations, contrats transactionnels, droits, politique historique, ni de l'architecture complète. Autorise le détail du modèle planning, aucun GO code.
- **Livrables / impacts :** [modèle V1.0](05-technical-architecture/modele-donnees.md), vue globale V0.5 PROPOSÉE et index ; fiches domaine et PL-01 V0.3 PROPOSÉES reliées au principe validé. Correspondance conception fonctionnelle et CA conservée. Aucun autre domaine détaillé.
- **Gate / suite :** modèle détaillé du premier parcours, contrats de lecture/données, Auth/droits, coûts et AT-04, backlog et GO delivery séparé. R2/R5, UX-02 et trop-perçu restent ouverts. Verdict principe D2 VALIDÉ, architecture en cours / aucun READY. Revue via contenus/diff GitHub ; seul `projects/arena-5/` sur `docs/arena-5`, aucune modification main/méthode/autre projet, PR/merge/Cursor exclus.


## AT-07 · Dictionnaire Planning V0.1 PROPOSÉ — tables et relations du premier socle

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical, modèle central et contraintes structurantes (qualification documentaire) · Aibō pilote, ChatGPT mentor. HEAD `7418b5917a02c51e3a26355c49f1767ba307a971` (D2 V1.0), main `c3f8895804ab0df784f16fe27775430e6e675355`, sources métier et références méthode consultées. Studio N/A.
- **Question / sources :** après validation D2, détailler le modèle de données de PL-01, AF-01/DAF-05, conception V0.2, UX-01 V1.3. Recommandation proportionnée : 5 tables cœur (terrains, horaires, réservations, blocages, occupations), 2 supports (clients, utilisateurs internes) dans une base ; pas d'anticipation des paiements, R2 ou accès autonome. Distinguer dossier et allocation, 1 réservation et 1/2 heures, XOR et unicité, contrôles cohérence parent/terrain/période. UUID et références métier séparées, champs et types candidats, aucun choix implémenté. Sources Postgres/Supabase officielles vérifiées ; aucune preuve de réalisation.
- **Livrables / impacts :** [dictionnaire Planning V0.1](05-technical-architecture/domaines/planning-reservations/donnees-planning.md), [architecture V0.6](05-technical-architecture/README.md), domaine et PL-01 V0.4 PROPOSÉS, index. Le modèle V1.0 validé (D2) est laissé inchangé. Contrat de lecture minimal : données fictives, sans coordonnées ni montants, sans écritures ; testabilité CA-01/02/37 et PL-01-CA1–5 conservée. Pas de schéma SQL ni auth détaillée. R2/R5, UX-02 et trop-perçu restent ouverts.
- **Gate / suite :** examiner dictionnaire, puis contrat d'accès/session/droits, stratégie persistance et environnement (AT-04), contrat technique du parcours, backlog et GO distinct. Verdict PROPOSÉ / NEEDS ARBITRATION, aucun COMPLETE ni READY. Périmètre strict `projects/arena-5/` sur `docs/arena-5`, revue GitHub fichiers/diff/ref, aucun code/Cursor, PR, merge ni autre projet/main/méthode.


## AT-07 · Dictionnaire Planning V1.0 VALIDÉ — structure de travail

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical, modèle central de l'exercice · Aibō pilote, ChatGPT mentor. HEAD `c64a32efad876d902f89b9bbfa782a59cd51cf7d`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, sources et routage relus. Studio N/A.
- **Décision Aibō :** « ok go », à la proposition de valider la structure avant Auth et habilitations. Accepter les cinq tables cœur et deux supports avec répartition et relations présentées ; [jet V0.1](https://github.com/mcleland147/sfia-workspace/commit/c64a32efad876d902f89b9bbfa782a59cd51cf7d) conservé. Ne fige pas types/colonnes et contraintes physiques, stratégie accès/migrations, transitions, droits ni protocole d'exploitation. Autorisation d'aborder Auth/droits, aucun GO code.
- **Livrables / impacts :** [dictionnaire Planning V1.0](05-technical-architecture/domaines/planning-reservations/donnees-planning.md), vue globale V0.7 PROPOSÉE et index ; fiches domaine et PL-01 V0.5 PROPOSÉES reliées. AT-02/06 restent validés selon leur portée ; aucune autre décision métier ni développement.
- **Gate / suite :** Auth/session/rôles et autorisations, stratégie accès/persistance, environnement et AT-04, contrat de lecture, backlog cycle 05, GO delivery séparé. R2/R5, UX-02 et trop-perçu restent ouverts. Verdict structure de travail VALIDÉE, architecture en cours / aucun READY. Revue GitHub contenus/diff/ref ; seul `projects/arena-5/` sur `docs/arena-5`, main/méthode/autres projets protégés, aucun PR/merge/Cursor.


## AT-08 · ADR-002 V0.1 PROPOSÉ — authentification et habilitations

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical, sécurité et accès structurants (qualification seule) · Aibō pilote, ChatGPT mentor. HEAD `3acc2cf2c4befc4a22ac039925ac01efb1824d34`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage et sources méthode/métier relus. Studio N/A.
- **Question / sources :** GO après validation structure AT-07 ; ADR-001, conception §5/6, AF, UX-02 et PL-01. C1 e-mail + mot de passe avec récupération, C2 lien/code sans mot de passe. C1 recommandé pour accès quotidien des deux personnels, coût/opérations proportionnés ; comptes individuels sur invitation, aucun accès public aux rôles internes. Auth gérée, profil actif et rôle côté serveur, refus par défaut ; mêmes droits métier opérationnels, paramétrage gérant seul, historique partagé lecture seule. Pas de droit d'administration Supabase accordé. Processus d'invitation/révocation des collaborateurs et éventuelle UI à qualifier avec Karim ; SMTP/session/MFA et sécurité production à qualifier, pas d'inscription B ni de nouvelles pratiques métier. Documentation officielle Supabase consultée, aucune preuve d'implémentation.
- **Livrables / impacts :** [ADR-002 V0.1](05-technical-architecture/adr/adr-002-authentification-habilitations.md), architecture V0.8 PROPOSÉE, index et PL-01 V0.6 PROPOSÉE reliée. Dictionnaire V1.0 et modèle D2 validés inchangés. INC-01 planning lecture par deux comptes fictifs seulement ; test accès/refus/contournement/désactivation attendu. Aucune création de compte, e-mail, maquette, configuration, DDL, service ou code.
- **Gate / suite :** arbitrage C1/C2 et principe des profils/droits, puis stratégie d'accès/persistance, contrat de lecture, UX connexion, environnement/AT-04, backlog et GO distinct. R2/R5, UX-02 et trop-perçu ouverts. Verdict PROPOSÉ / NEEDS ARBITRATION, aucun COMPLETE ni READY. Périmètre strict `projects/arena-5/` sur `docs/arena-5` ; diff, contenus et ref contrôlés ; aucun PR/merge/Cursor/main/méthode/autre projet.


## AT-08 · ADR-002 V1.0 VALIDÉ — C1 uniquement

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical, décision d'accès pour l'exercice · Aibō pilote, ChatGPT mentor. HEAD `3219db40a94da4a0d9b23a8478f7c712ceea15fb`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage et sources relus. Studio N/A.
- **Décision Aibō :** « je valide la C1 » ; mode e-mail et mot de passe individuels, récupération par e-mail ; C2 non retenue. [Jet V0.1](https://github.com/mcleland147/sfia-workspace/commit/3219db40a94da4a0d9b23a8478f7c712ceea15fb) conservé. Ne transforme pas les autres dispositions proposées (profils, contrôles, MFA, sessions, responsabilités d'administration, accès DB) en décisions. Matrice métier validée antérieurement inchangée. Demande explicite du pilote : présenter en une fois l'ensemble des arbitrages restant au cycle 06, pour une vision globale et validation groupée.
- **Livrables / impacts :** [ADR-002 V1.0](05-technical-architecture/adr/adr-002-authentification-habilitations.md), architecture V0.9 et PL-01 V0.7 PROPOSÉES, index. Aucune identité créée, modification Auth, envoi, code, compte, facture ni maquette.
- **Gate / suite :** compiler tous les arbitrages du cycle et recommandations, distinguer maintenant vs différé vs Karim, puis décision Aibō. Pas de COMPLETE/READY ni GO delivery. Revue GitHub contenus/diff/ref ; seul `projects/arena-5/` sur `docs/arena-5`, main/méthode/autres projets protégés, aucun PR/merge/Cursor.


## Cycle 06 · Grille G01–G11 V0.1 PROPOSÉE — revue groupée avant décision

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical, arbitrages structurants groupés en qualification documentaire · Aibō pilote, ChatGPT mentor. HEAD `3dfcf86f439de4ad26909537f521e5748eaa92c0` (C1 validée), main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés et références méthode/projet consultées. Studio N/A.
- **Question / sources :** demande explicite Aibō de balayer tous les arbitrages d'un coup ; AT-01–08, DUX-01, ADR-001/002, D2/dictionnaire et AF/UX/PL-01. Ne pas faire revalider le socle acquis ; présenter choix, alternatives, compromis et recommandations par décision, distinguer Karim et lots différés. Ne pas transformer la grille en décision automatique.
- **Recommandations (G01–G11) :** monolithe modulaire ; INC-01 connexion+planning lecture ; SDK Auth + SQL serveur via pg sans ORM, accès métier direct navigateur fermé ; migrations SQL versionnées et contraintes dictionnaire/seed fictif ; profils/permissions serveur, comptes nominatifs et sécurité réelle à qualifier ; Tailwind/tokens Figma et UX ciblée ; route serveur planning/date sans nouvelle API publique, données minimales ; relecture sur navigation/focus/actions + polling 30 s (candidat), Realtime différé ; Vercel Pro/Supabase Pro région UE spécifique, env isolés (prix base indicatif 45 USD/mois hors autres frais) ; support ponctuel avec contrat, reprise testée ; QA automatisée et preuves runtime/gates. Les choix sont proposés, aucune configuration, aucun achat, aucune preuve runtime. R2/R5, trop-perçu, UX-02, accès personnel/exploitation et intégrations à qualifier au bon lot ou avec Karim.
- **Livrables / impacts :** [grille V0.1](05-technical-architecture/arbitrages-cycle-06.md), architecture V0.10 PROPOSÉE et index ; registre AT intact et sources validées inchangées. Prochaine revue groupée Aibō avec exceptions explicites ; ADR/contrats à consolider post-arbitrage, UX ciblée, backlog cycle 05 puis GO delivery cycle 08 distinct. Verdict PROPOSÉ / NEEDS ARBITRATION, aucun COMPLETE ni READY. Périmètre strict `projects/arena-5/` sur `docs/arena-5`, contrôle diff/contenus/ref, aucun autre projet/main/méthode/code/PR/merge/Cursor/external activation.


## AP-01 · VALIDÉ — exercice local, sans mise en production

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Aibō pilote, ChatGPT mentor. HEAD `b6747917b03f40b70166990bbd88b5a8f218c3ee`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage et sources méthode/projet relus. Studio N/A.
- **Décision Aibō :** rappel explicite « cas fictif », « ça ne sera pas mis en production », « du basique », « faire ça en local ». Direction locale retenue, sans abonnement cloud, hébergement externe, données/comptes/notifications/paiements réels ni coût de service engagé. GitHub demeure source de vérité documentaire ; aucun retour au dépôt local de documentation. Le local technique futur est autorisé comme orientation, pas un GO code ou installation. Le scénario commercial de Karim demeure fictif et ses règles réservées (R2/R5, trop-perçu) inchangées.
- **Correction / alternatives :** précédent scénario nominal Vercel Pro + Supabase Pro (45 USD/mois indicatifs) non retenu dans la cible de l'exercice, [jet de référence V0.1](https://github.com/mcleland147/sfia-workspace/commit/b6747917b03f40b70166990bbd88b5a8f218c3ee) conservé. Recommandation G09 adaptée à Next.js localhost + Supabase CLI/containers compatibles Docker à vérifier (PostgreSQL/Auth locaux, Mailpit de recette). G03 accès SQL local sans pooler serverless, G05 récupération locale et contrôle d'accès, G10 guide minimal de démarrage/réinitialisation au lieu d'exploitation réelle, G11 recette locale. DAT de production, SMTP/CB/SMS réels, coûts et support contractuel hors périmètre. Documentation officielle local stack et test Auth/Mailpit consultée ; aucun prérequis installé ni état machine inventé.
- **Livrables / impacts :** [grille consolidée V0.2](05-technical-architecture/arbitrages-cycle-06.md), architecture V0.11 PROPOSÉE, index. Les ADR antérieurs sont conservés dans leur version validée et AP-01 prévaut quant au périmètre d'exécution. G09 direction locale validée, G09 détails et G01–08/G10–11 restent PROPOSÉS sans validation anticipée. Aucun autre choix structurant pris.
- **Gate / suite :** reprendre balayage groupé révisé avant contrat technique et GO distinct ; vérifier prérequis locaux lors d'un mandat séparé. Aucun COMPLETE/READY, aucune production, aucun code sur docs/arena-5. Revue via diff/contenus GitHub, périmètre strict `projects/arena-5/` sur `docs/arena-5`, main/méthode/autres projets protégés, aucun PR/merge/Cursor/external activation.


## Cycle 06 · G01–G11 V1.0 VALIDÉ — arbitrage groupé

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical, orientations structurantes d'accès, données, architecture et environnement limitées à l'exercice · Aibō pilote, ChatGPT mentor. HEAD `411b0cada31abbb69b5dbbcaf7d5ce52a3493623`, main `c3f8895804ab0df784f16fe27775430e6e675355` contrôlés, routage et sources méthode/métier relus. Studio N/A.
- **Décision Aibō :** « oui », à « Valides-tu l'ensemble des arbitrages G01 à G11 pour que nous préparions la sortie du cycle 06 ? ». Validation de toutes les orientations révisées dans [grille V0.2](https://github.com/mcleland147/sfia-workspace/commit/411b0cada31abbb69b5dbbcaf7d5ce52a3493623), sans exception : G01 une application modulaire ; G02 INC-01 connexion et consultation ; G03 SQL serveur pg local/Auth SDK, sans ORM ; G04 migrations SQL et seed fictif, intégrité ; G05 contrôles serveur profil/rôle et Mailpit local ; G06 React/Tailwind, Figma et UX ciblée ; G07 lecture serveur planning/date ; G08 lecture ouverture/date/focus/actions et polling 30 s à éprouver ; G09 Next.js localhost et Supabase CLI local ; G10 démarrage/réinitialisation contrôlée ; G11 QA mixte locale et preuves. AP-01: fictif, aucun cloud, coût de service engagé ni production. Détails de schéma/versions/outils et preuves encore à qualifier, pas de validation de la réalisation.
- **Livrables / impacts :** [grille V1.0](05-technical-architecture/arbitrages-cycle-06.md) VALIDÉE, architecture V0.12 PROPOSÉE et index actualisés ; AT-01/02/03/04/07/08 reliés aux choix, D2/C1 préservés, pas de changement métier. Aucune installation, compte, frais, migration, code ou maquette.
- **Gate / suite :** formaliser décision de persistance, consolider contrat PL-01 et revue de sortie selon §6.4, présenter séparément verdict et réserves. UX connexion/mobile/erreurs et backlog cycle 05, prérequis locaux, autorisation distincte des cycles techniques et GO delivery cycle 08 restent obligatoires ; tests non exécutés. R2/R5, UX-02, trop-perçu réservés aux lots concernés. Aucun COMPLETE ou READY par simple assentiment de la grille. Revue GitHub contenus/diff/ref ; seul `projects/arena-5/` sur `docs/arena-5`, main/méthode/autres projets protégés, sans PR/merge/Cursor/external activation.


## Cycle 06 · Revue de sortie V0.1 PROPOSÉE — COMPLETE WITH RESERVES

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical, revue documentaire des décisions et dépendances structurantes · Aibō pilote, ChatGPT mentor. HEAD `646b5f6761196d1be0d340058d9673df95b64c9e` (grille V1.0), main `c3f8895804ab0df784f16fe27775430e6e675355`, routage §6.4 et sources méthode/métier contrôlés. Studio N/A.
- **Livrables / impacts :** [ADR-003 persistance locale V0.1](05-technical-architecture/adr/adr-003-persistance-locale.md) formalise G03/G04 déjà validés, pas de nouvel arbitrage/détails exécutés. [PL-01 V0.8](05-technical-architecture/domaines/planning-reservations/ecrans/planning.md) PROPOSÉE : énonce route/date, profil/session, SQL local lecture, contrat données/erreurs et rafraîchissement, CA6/7 proposés dérivés. Dictionnaire/modèle D2 et ADR précédents préservés ; [architecture V0.13](05-technical-architecture/README.md) et index consolidés, domaine V0.6 PROPOSÉ. [Revue de sortie V0.1](05-technical-architecture/revue-sortie-cycle-06.md) vérifie livrables §6.4, dépendances, preuves attendues, bilan pédagogique sur faits, gates.
- **Recommandation / verdict :** proposer COMPLETE WITH RESERVES pour architecture de travail INC-01 et trajectoire globale locale. Ce n'est pas une clôture automatique, aucune preuve d'implémentation, aucune validation DELIVERY READY ou DESIGN READY globale. Aibō doit approuver la revue et passage. Réserves : UX ciblée (connexion/récupération, mobile, chargement/erreurs et actions hors lot), backlog cycle 05, prérequis/environnement local et espace technique autorisé, DDL/seed/accès et QA à prouver avant réalisation ; R2/R5, UX-02 et trop-perçu à traiter avant parcours dépendants. Production hors périmètre AP-01. Pas de niveau SFIA attribué.
- **Suite si accord :** cycle 05 backlog INC-01, compléments UX ciblés avant code UI, préparation locale cycle 07 si nécessaire et GO delivery cycle 08 distinct ; QA cycle 09. Aucun prompt Cursor ni installation maintenant. Revue via contenus/diff/ref GitHub, périmètre `projects/arena-5/` uniquement sur `docs/arena-5`, main/méthode/autres projets protégés ; aucun autre projet, PR/merge/exécution.


## Cycle 06 · Revue de sortie V1.0 VALIDÉE — COMPLETE WITH RESERVES

- **Date / rôle :** 30 décembre 2026 (Europe/Paris) · Cycle 06 Architecture technique · Critical (revue d'orientations structurantes, documentaire uniquement) · Aibō pilote, ChatGPT mentor. HEAD `b01d4a5d91cfc4d607202b910ecc9aa7920f2e1e`, main `c3f8895804ab0df784f16fe27775430e6e675355` vérifiés ; template §4.1/4.2, routage §6.4 et méthode cycles §4.5 consultés, dossier projet relu. Studio N/A.
- **Décision et portée :** accord conditionnel antérieur d'Aibō (« S'il n'y a pas de points supplémentaires à voir sur l'archi technique, je valide ») ; demande de reprise et passage à l'étape suivante confirmant l'intention. Après contrôle du [jet V0.1](https://github.com/mcleland147/sfia-workspace/commit/b01d4a5d91cfc4d607202b910ecc9aa7920f2e1e), des décisions G01–G11, ADR, D2/dictionnaire, PL-01 et des réserves, aucun arbitrage d'architecture de travail supplémentaire bloquant identifié. Retenir la clôture documentaire **COMPLETE WITH RESERVES**, pas de nouveau choix technique, pas de validation globale des détails de réalisation. La version V0.13 et la revue V0.1 restent historisées ; [architecture V1.0](05-technical-architecture/README.md) et [revue V1.0](05-technical-architecture/revue-sortie-cycle-06.md) validées dans leur périmètre, ADR-003 V0.1/PL-01 V0.8 proposés conservés pour qualification au bon gate.
- **Réserves et preuves :** cycle 04 suspendu non clos ; UX connexion/récupération/mobile/chargement/erreurs et actions hors lot à préciser avant UI ; DDL, seed, droits, isolation, versions, prérequis locaux, contrat d'exécution et tests à confirmer. R2/R5, UX-02 et trop-perçu réservés aux incréments dépendants. AP-01 strict (fictif local, aucun cloud, aucun coût, aucun service réel). Aucun résultat de test, aucun DESIGN READY global, aucun DELIVERY READY, aucun GO Cursor/code.
- **Bilan :** capacité observée à challenger et arbitrer une architecture proportionnée (G01–G11, T2/D2/C1) ; travailler maintenant découpage vertical, critères et preuves. Aucun niveau SFIA attribué. Prochaine étape : cycle 05 Backlog / user stories, Standard, INC-01 uniquement, stories INVEST, critères testables, priorités et dépendances, puis UX ciblée, cycle 07 si pertinent, GO cycle 08 distinct et QA cycle 09. Aucun backlog validé ni nouveau développement autorisé.
- **Contrôle :** modification documentaire de fin de cycle uniquement, dans index, journal, architecture et revue de sortie de `projects/arena-5/` sur `docs/arena-5`. Aucun autre projet, main, méthode, PR, merge, code, installation, compte, action réelle ni prompt Cursor. Arrêt si divergence de HEAD. Revue par contenus/diff GitHub.
