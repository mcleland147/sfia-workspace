# Arena Five | Conception fonctionnelle

**Version 0.2 · 24 décembre 2026 · Révisions R2 et AF-01 du 26 décembre 2026 · SFIA v2.6 · Cycle 02 · Profil Standard**

Exercice de pilotage assisté par IA · Passage au cycle 03 avec réserves R2 et R5

## 1. Décision à prendre

Le socle interne peut servir de base à l’étude de l’architecture fonctionnelle. Les réserves commerciales R2 et R5 sont reportées à la restitution. Karim choisira le périmètre commercial après comparaison des devis.

**Objectif métier.** Karim et son collègue doivent pouvoir gérer les mêmes disponibilités depuis le téléphone et l’ordinateur d’accueil, sans double réservation. Les clients habitués peuvent continuer à appeler. La réservation autonome et les rappels doivent réduire les sollicitations et les absences.

| Périmètre | Contenu à chiffrer |
|---|---|
| A · Gestion interne | Planning partagé, saisie téléphone et accueil, déplacements, annulations, blocages, encaissements fractionnés, historique et filtres |
| B · Réservation autonome | Socle A, accès client, disponibilités, réservation et gestion de ses propres créneaux, préférences et rappels |
| Acompte à distance | Option chiffrée séparément pour A et B. Lien de paiement pour une saisie interne, paiement direct pour une réservation en ligne |
| Exploitation | Séparer hébergement, communications, frais de paiement et assistance ponctuelle. Isoler le coût des envois aux clients sans compte |

Karim envisage 4 000 €, jusqu’à 5 000 € si l’accès en ligne justifie le supplément. La mise en service est souhaitée sous un mois, avec souplesse. Aucun prix ni délai ferme. Karim peut ressaisir les réservations à venir avant ouverture. Prévoir un rapprochement avec l’agenda papier au démarrage.

**Hors périmètre actuel.** Import historique, analyses commerciales, export, affectation automatique d’un terrain de remplacement, choix techniques et engagement de maintenance continue.

## 2. Modèle métier retenu

Le schéma conserve les sept objets validés. Un créneau correspond à une heure datée sur un terrain précis. La disponibilité se déduit des horaires, des blocages et des réservations qui occupent encore le créneau.

```mermaid
erDiagram
    CLIENT ||--o{ RESERVATION : effectue
    RESERVATION }o--|{ CRENEAU : couvre
    CRENEAU }o--|| TERRAIN : appartient_a
    RESERVATION ||--o{ PAIEMENT : donne_lieu_a
    UTILISATEUR_INTERNE |o--o{ RESERVATION : enregistre
    UTILISATEUR_INTERNE ||--o{ BLOCAGE : declare
    BLOCAGE }o--|{ CRENEAU : immobilise
```

- Une réservation a un réservataire et couvre une ou deux heures consécutives du même terrain. Plusieurs réservations peuvent figurer dans l’historique d’un créneau. Une seule peut l’occuper à un instant donné.
- La saisie interne est facultative pour une réservation en ligne. L’auteur de la saisie et le client bénéficiaire sont deux personnes potentiellement différentes.
- Un paiement est rattaché à une réservation. Plusieurs joueurs peuvent régler le même match sans devenir chacun réservataire.
- Le compte client, le journal des actions et les notifications sont décrits séparément. Le compte est obligatoire pour réserver en autonomie et facultatif au téléphone ou à l’accueil.

## 3. Planning et prix

| Jour | Ouverture | Avant 18 h | Dès 18 h | Acompte si option retenue |
|---|---|---:|---:|---|
| Lundi à jeudi | 14 h – 23 h | 60 €/h | 80 €/h | Aucun |
| Vendredi | 14 h – minuit | 60 €/h | 80 €/h | Dès 18 h |
| Samedi | 10 h – minuit | 80 €/h | 80 €/h | Dès 18 h |
| Dimanche | 10 h – 22 h | 80 €/h | 80 €/h | Aucun |

Trois terrains identiques. Départs à l’heure pleine. Chaque heure doit être ouverte et disponible. Additionner les tarifs horaires sans remise. Une heure incluse dans la période soumise à acompte suffit pour exiger 20 € par réservation, montant paramétrable.

**Exemple.** Le vendredi de 17 h à 19 h coûte 140 €. Si les acomptes sont activés, le client verse 20 € puis règle 120 € à l’accueil. Le vendredi de 16 h à 18 h coûte 120 € et se confirme sans acompte.

## 4. Parcours et états

### Réserver et payer

1. Le personnel ou le client habilité choisit une durée et un terrain disponible. Le personnel identifie le réservataire par son prénom et son téléphone.
2. À la confirmation, vérifier à nouveau toutes les heures demandées. En cas de conflit, refuser la demande entière et proposer une autre disponibilité.
3. Sans acompte requis, confirmer immédiatement. Si un acompte est requis, appliquer le délai ci-dessous. Paiement à distance uniquement par carte.
4. Si le paiement aboutit à temps, confirmer. À l’expiration, libérer les heures. Si un versement est effectué après expiration, déclencher automatiquement son remboursement intégral sans réactiver la demande. Pour un déplacement expiré, conserver la réservation initiale. Vérifier l’heure effective du paiement si seule la confirmation bancaire arrive en retard.
5. À l’accueil, enregistrer chaque versement en carte ou espèces. Le solde correspond au tarif diminué des sommes déjà encaissées et non remboursées. Distinguer une somme conservée après annulation d’un solde à réclamer pour un match.

**Délai de paiement de l’acompte à distance.** Proposition validée par le pilote, à présenter à Karim. Le temps restant est calculé à la demande. Le délai accordé reste fixe, même si le client franchit ensuite un seuil.

| Temps restant avant le début | Délai accordé |
|---|---|
| 30 minutes ou plus, y compris entre 30 et 60 minutes | 30 minutes |
| De 10 minutes incluses à moins de 30 minutes | 10 minutes |
| Moins de 10 minutes | Accueil uniquement. Si le terrain est libre, règlement intégral sur place, sans acompte distinct, puis confirmation immédiate, sans blocage provisoire en ligne. Proposition du pilote à confirmer par Karim. |

| Élément | États utiles et transitions |
|---|---|
| Réservation | En attente → confirmée ou expirée. Confirmée → terminée, annulée ou non honorée. Une modification réussie conserve une réservation confirmée. |
| Demande de déplacement avec acompte | En attente → acceptée ou expirée. La réservation d’origine reste confirmée pendant l’attente. |
| Règlement | Non réglé, partiel ou réglé. Un match terminé peut présenter un solde restant. |
| Remboursement | Demandé, réussi ou en échec. La confirmation de remboursement exige une réussite constatée. |
| Blocage manuel | Actif sur la période indiquée, puis levé ou arrivé à terme. |
| Créneau | Libre, retenu provisoirement, réservé ou bloqué. Hors ouverture, aucune réservation possible. |

### Modifier

Le délai normal est de 24 h avant le début, sauf dérogation. Vérifier la disponibilité, recalculer le prix et présenter le nouveau solde. Reporter les sommes déjà versées sur la réservation déplacée. Pour un déplacement sur le même terrain avec chevauchement, les heures appartenant à la réservation déplacée ne constituent pas un conflit avec elle-même. Vérifier les heures supplémentaires ; si le déplacement échoue, conserver l'intégralité de la réservation initiale, et libérer les heures abandonnées seulement à la confirmation (AF-01 V1.0, DAF-06).

- Du vendredi à 19 h vers le lundi à 15 h, avec 20 € versés, le nouveau solde est de 40 €.
- Du lundi à 15 h vers le samedi à 19 h, si l’acompte devient exigible, conserver le lundi et retenir le samedi pendant le délai applicable au nouveau créneau. Paiement réussi, confirmer le samedi et libérer le lundi. Sinon, libérer uniquement le samedi.
- Autoriser une seule modification en attente par réservation. Refuser toute deuxième demande simultanée sans retenir un autre terrain ni prolonger le délai initial.

### Annuler ou immobiliser un terrain

| Situation | Résultat attendu |
|---|---|
| Annulation à 24 h ou plus | Libérer la réservation et rembourser l’acompte intégralement. |
| Annulation à moins de 24 h ou absence | Conserver l’acompte sauf dérogation motivée. Sans acompte, aucune pénalité supplémentaire définie. |
| Blocage par le centre | Empêcher les nouvelles réservations, identifier les réservations touchées et enregistrer le motif. |
| Annulation imputable au centre | Annuler les réservations concernées, rembourser toutes les sommes encaissées et informer les clients. Proposer d’autres créneaux disponibles sans réaffectation automatique. |

Une réservation annulée sur un terrain bloqué ne rend pas le créneau réservable tant que le blocage reste actif. En cas d’échec de remboursement, conserver l’annulation et signaler la somme à régulariser au personnel.

## 5. Droits et traçabilité

| Action | Gérant | Collaborateur | Client en ligne |
|---|---|---|---|
| Consulter les disponibilités | Oui | Oui | Oui, sans identité des autres clients |
| Créer, consulter, déplacer, annuler | Toutes | Toutes | Ses réservations, sous conditions |
| Bloquer ou débloquer | Oui | Oui | Non |
| Encaisser, rembourser, déroger | Oui | Oui | Non |
| Consulter les montants | Toutes | Toutes | Ses réservations |
| Modifier tarifs, horaires et conditions d’acompte | Oui | Non | Non |
| Consulter le journal global, filtrer et ouvrir le détail | Oui | Oui | Non |
| Modifier ou supprimer une entrée du journal | Non | Non | Non |

**Journal.** Pour chaque opération du personnel, conserver l’auteur identifiable, la date et l’heure, l’action, la référence concernée et le motif lorsqu’il est requis. Motif obligatoire pour remboursement, dérogation et blocage. Distinguer également les actions du client et les traitements automatiques. Filtres confirmés par période, type d’action et collaborateur. La recherche par référence est proposée.

**Décision du pilote · R1 levée.** Le gérant et chaque collaborateur peuvent examiner toutes les opérations du centre en lecture seule, y compris celles réalisées par un autre membre du personnel. Chaque correction crée une nouvelle entrée et conserve l’original. Seul le gérant peut changer les tarifs, les horaires et les conditions d’acompte.

**Recommandation.** Conserver les valeurs avant et après changement quand elles sont utiles à l’investigation.

## 6. Accès client et notifications

**Réservation par téléphone, avec ou sans compte.** Le personnel recherche les fiches par numéro avant de créer une fiche. Il confirme le prénom et le numéro avec l’appelant puis réutilise la fiche correspondante. Le prénom et le numéro sont requis, l’e-mail reste facultatif. Un numéro partagé ne suffit pas pour fusionner des fiches ou donner accès aux anciennes réservations.

Pour un client sans compte, le numéro renseigné sert de destinataire par défaut des SMS automatiques. Si un acompte est exigé, envoyer le lien de paiement et l’échéance, puis la confirmation après paiement dans le délai. Sinon, envoyer la confirmation dès l’enregistrement. Appliquer les rappels encore à venir. Aucun compte ni installation nécessaires.

La réservation en autonomie exige un compte avec connexion et récupération d’accès. Recueillir et vérifier l’e-mail et le téléphone. Aucun besoin d’adresse postale identifié.

**Rattachement du compte à la fiche client — option B validée par le pilote.** À l’inscription, vérifier le numéro par SMS puis rechercher une fiche existante. Le code SMS confirme le contrôle actuel du numéro. À lui seul, il ne prouve pas que les réservations antérieures appartiennent au titulaire.

- Si aucune fiche ne correspond, créer une fiche et la rattacher au compte.
- Après vérification du téléphone par SMS et contrôle d’une référence de réservation antérieure, si le rapprochement est sans ambiguïté, rattacher automatiquement le compte à la fiche existante. Afficher ses réservations passées et à venir sans les dupliquer.
- Si le numéro est partagé, réattribué ou associé à plusieurs fiches, ou si un doute subsiste, suspendre le rattachement et demander une vérification au personnel. Ne révéler aucune réservation antérieure avant validation.

**Changement de numéro.** La fiche conserve un identifiant permanent, indépendant du téléphone. Les réservations passées et futures restent rattachées à cette fiche.

- Avec compte, le client se réauthentifie puis valide son nouveau numéro par SMS. Après validation, les futurs SMS utilisent le nouveau numéro, y compris les rappels déjà planifiés.
- Sans compte et avec un ancien numéro, le personnel recherche la fiche et contrôle l’identité et le lien avec les réservations. Si la vérification aboutit, il actualise le numéro, rattache la fiche au compte créé et journalise son intervention. Si le doute persiste, aucune modification ni divulgation.

Pour un client inscrit, envoyer les confirmations courantes par e-mail et les annulations imputables au centre par SMS et e-mail. Le client choisit e-mail, SMS ou les deux pour ses rappels. Le lien du message ouvre la réservation concernée après contrôle d’accès. L’espace personnel affiche toujours le dernier état connu, même si le message n’arrive pas.

| Déclencheur | Comportement |
|---|---|
| Confirmation ou modification | Communiquer le terrain, la date, les heures, le total, les versements et le solde. |
| Acompte attendu | Communiquer le montant et l’échéance. Pour une réservation téléphonique, fournir le lien de paiement. |
| Expiration | Signaler la fin de la retenue. Pour un déplacement expiré, rappeler que le créneau initial reste confirmé. |
| 48 h avant le match | Rappeler les horaires et la limite d’annulation. Donner accès aux actions encore permises. |
| 12 h avant le match | Envoyer le second rappel. Les deux rappels sont programmés entre 8 h et 21 h, heure locale du centre. Si une échéance tombe hors plage, avancer le rappel au dernier 21 h précédent. |
| Annulation et remboursement | Distinguer la notification d’annulation de la confirmation du remboursement effectif. |

**Planification.** Recalculer les rappels après déplacement, supprimer ceux d’un match annulé et ignorer les échéances déjà passées après ajustement. À moins de 12 h du match, envoyer uniquement la confirmation. La plage horaire concerne les rappels.

**Proposition.** Signaler les échecs d’envoi au personnel et permettre une relance.

## 7. Critères d’acceptation pour la future recette

Ces exemples décrivent les résultats à vérifier. Aucun test applicatif n’a été exécuté.

| Test | Situation | Résultat observable |
|---|---|---|
| CA-01 | Deux personnes demandent simultanément le dernier terrain libre à 19 h | Une seule réservation occupe le terrain. L’autre demande signale le conflit. |
| CA-02 | Lundi 22 h–minuit ou départ à 17 h 30 | Demande refusée. Aucun créneau partiellement retenu. |
| CA-03 | Vendredi 17 h–19 h, option active | 140 € au total, un acompte de 20 €, puis 120 € de solde. |
| CA-04 | Dimanche 18 h–19 h | 80 €, confirmation immédiate, sans acompte. |
| CA-05 | Nouvelle réservation sans règlement à l’expiration du délai applicable | Réservation expirée, heures libérées. |
| CA-06 | Déplacement du lundi au samedi sans règlement à temps | Lundi confirmé, samedi libéré. Si l’acompte arrive à temps, résultat inverse. |
| CA-07 | Match de 80 €, acompte 20 €, deux versements de 30 € | Soldes successifs de 60 €, 30 € puis 0 €. |
| CA-08 | Annulation exactement 24 h avant puis cas distinct à 23 h 59 | Remboursement dans le premier cas, conservation dans le second sauf dérogation. |
| CA-09 | Terrain endommagé, réservation avec 20 € versés | Blocage maintenu, réservation annulée, 20 € à rembourser, confirmation de remboursement après succès. |
| CA-10 | Collaborateur tente une dérogation sans motif puis avec motif | Première action refusée. Seconde tracée et retrouvable par le gérant avec les filtres. |
| CA-11 | Client ouvre le lien d’une réservation appartenant à un tiers | Aucun détail accessible, aucune modification possible. |
| CA-12 | Réservation déplacée après le premier rappel | Aucun rappel à l’ancien horaire. Recalculer les échéances futures à partir du nouveau départ. |
| CA-13 | Collaborateur tente de modifier un tarif | Tarif inchangé. Le gérant peut effectuer cette opération. |
| CA-14 | Remboursement en échec après annulation | Réservation toujours annulée, aucune fausse confirmation, suivi visible pour le personnel. |
| CA-15 | Karim est absent. Un collaborateur recherche les remboursements du mois réalisés par Karim. | Le collaborateur retrouve les opérations et consulte leur détail, avec auteur, date, heure, motif et référence. |
| CA-16 | Le gérant ou un collaborateur tente de modifier ou de supprimer une entrée du journal. | Les deux actions sont refusées. Une correction métier autorisée ajoute une entrée sans altérer l’original. |
| CA-17 | Un client tente de consulter le journal global. | L’accès est refusé. Le client conserve la consultation de ses propres réservations. |
| CA-18 | Match vendredi à 19 h avec acompte. Demandes indépendantes à 18 h, 18 h 15 et 18 h 30 | Délai de 30 minutes. Échéances respectives à 18 h 30, 18 h 45 et 19 h. |
| CA-19 | Même match. Demandes indépendantes à 18 h 31 et 18 h 50 | Délai de 10 minutes. Échéances à 18 h 41 et 19 h. |
| CA-20 | Même match. Demande à 18 h 51 | Aucun créneau retenu à distance. À l’accueil, si le terrain est libre, encaisser la totalité du prix du match, sans acompte distinct, puis confirmer immédiatement. |
| CA-21 | Après expiration, un acompte de 20 € est payé alors que le créneau a été réattribué. | Déclencher automatiquement le remboursement de 20 €. La demande reste expirée et la nouvelle réservation est préservée. |
| CA-22 | Un déplacement du lundi au samedi expire avant le paiement effectif. | Rembourser automatiquement le versement tardif. Le lundi reste confirmé et le samedi ne revient pas au demandeur. |
| CA-23 | Une modification attend un acompte. Le client demande un autre déplacement. | Refuser la deuxième demande sans bloquer de créneau supplémentaire. La première échéance reste inchangée. |
| CA-24 | Match samedi à 10 h confirmé le mercredi | Premier rappel jeudi à 10 h. Second rappel vendredi à 21 h au lieu de 22 h. |
| CA-25 | Match vendredi à 20 h confirmé le mardi | Rappels mercredi à 20 h et vendredi à 8 h. |
| CA-26 | Match samedi à 10 h confirmé vendredi à 21 h 30 | Confirmation seule. Aucun rattrapage du rappel avancé à 21 h. |
| CA-27 | Appel sans compte ni e-mail, numéro nouveau, aucun acompte | Le personnel saisit le prénom et le numéro. La confirmation part automatiquement par SMS et les rappels futurs sont programmés. |
| CA-28 | Appel pour un créneau soumis à acompte | Le SMS contient le lien et l’échéance. Le SMS de confirmation suit le règlement dans le délai. |
| CA-29 | Un habitué rappelle avec son numéro | Après vérification, le personnel réutilise sa fiche. Les deux réservations figurent dans son historique sans création de doublon. |
| CA-30 | Un habitué crée son compte. Son numéro et son identité sont vérifiés. Sa fiche comporte cinq réservations passées et deux à venir dont il est le réservataire. | Le compte est rattaché à la fiche existante. Les sept réservations sont visibles une seule fois. |
| CA-31 | Le code SMS est valide mais le numéro correspond à deux clients ou l’appartenance des réservations reste incertaine. | Aucun rattachement automatique et aucune divulgation. Après contrôle du personnel, seules les réservations du titulaire vérifié sont accessibles. |
| CA-32 | Client connecté, réauthentifié et nouveau numéro confirmé par SMS | Identifiant et historique inchangés. Le prochain rappel SMS part au nouveau numéro uniquement. |
| CA-33 | Client sans compte ayant changé de numéro, puis contrôle concluant par le personnel | Fiche réutilisée, coordonnées mises à jour, rattachement tracé et réservations conservées. |
| CA-34 | Changement de numéro avec contrôle non concluant | Aucun changement de coordonnées, aucun rattachement ni accès à l’historique pour le demandeur. |
| CA-35 | Client inscrit ayant choisi les rappels par SMS uniquement | Confirmation courante par e-mail, rappel par SMS et annulation par le centre sur les deux canaux. |
| CA-36 | Téléphone vérifié, référence ancienne fournie mais incohérente | Aucun historique divulgué. Le personnel doit vérifier le rapprochement. |
| CA-37 | Déplacement autorisé de 17 h–19 h vers 18 h–20 h sur le même terrain ; cas indépendants avec 19 h–20 h libre ou occupée/bloquée | 18 h–19 h ne bloque pas sa propre réservation. Si 19 h–20 h est libre et le déplacement confirmé, réserver 18 h–20 h et libérer 17 h–18 h. Si 19 h–20 h est indisponible ou le devient avant confirmation, aucune modification de la réservation initiale. |

## 8. Revue de sortie et réserves

| Réserve | Recommandation ou décision attendue | Échéance |
|---|---|---|
| R1 · Droits et journal | Consultation globale en lecture seule pour tout le personnel. Voir § 5 et CA-15 à CA-17. | Levée par le pilote |
| R2 · Acompte | Délais et règlement intégral sur place à moins de 10 minutes à confirmer par Karim (CA-18 à CA-20). Le pilote a retenu le remboursement automatique des versements tardifs et une seule modification en attente (CA-21 à CA-23). | Avant engagement du module |
| R3 · Communications | Horaires et canaux retenus selon le § 6. | Levée par le pilote |
| R4 · Accès client | Compte obligatoire en autonomie, rattachement vérifié et traitement manuel du doute. | Levée par le pilote |
| R5 · Offre | Comparer A, B et l’option d’acompte, en séparant coûts initiaux et récurrents. Karim arbitre le périmètre. | Avant engagement commercial |

**Revue du 25 décembre 2026.** La conception permet d’étudier les frontières entre planning, réservations, paiements, droits et notifications. Le pilote autorise le passage au cycle 03 avec R2 et R5 reportées. Un conflit non résolu sur les droits, les encaissements ou le périmètre doit être soumis au pilote avant tout engagement sur la partie concernée.

**Périmètre de revue.** Profil Standard, car le travail formalise les règles métier sans choix d’architecture. Pièces de revue intégrées au présent document — modèle, règles, cas de recette et réserves. Documentation locale au moment de cette revue, transférée le 25 décembre vers GitHub suivant le [journal de décisions](../decisions.md#publication-sur-github). Aucun mandat Cursor, aucune décision d’architecture ou de mise en production.

## Sources

Entretiens simulés avec Karim et arbitrages du pilote dans la conversation Arena Five. Les propositions d’accompagnement restent identifiées séparément. Les identifiants CA et R sont propres à cette synthèse.

Références Git sous main au commit 9d714b9, consultées le 24 décembre 2026.

- [Guide de routage SFIA](https://github.com/mcleland147/sfia-workspace/blob/9d714b9728afd8a0b5097a42622f162cb8a2211f/method/sfia-fast-track/core/sfia-cycle-routing-guide.md) et [template opérationnel v2.6](https://github.com/mcleland147/sfia-workspace/blob/9d714b9728afd8a0b5097a42622f162cb8a2211f/prompts/templates/sfia-cycle-execution-template.md)
- [Contrat de connaissance candidat du cycle 02](https://github.com/mcleland147/sfia-workspace/blob/9d714b9728afd8a0b5097a42622f162cb8a2211f/method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/pilots/02-conception-fonctionnelle.md)
- [Fiche de pratique Business Analyst, brouillon](https://github.com/mcleland147/sfia-workspace/blob/9d714b9728afd8a0b5097a42622f162cb8a2211f/docs/practices/roles/business-analyst-method.md)

