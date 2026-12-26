# Arena 5 · Architecture fonctionnelle

[Projet](../README.md) · Cycle 03 · 26 décembre 2026 · Profil Standard · Carte globale VALIDÉE (DAF-03, 104ed5b) · Cartographie des échanges V4 PROPOSÉE · AF-01 en revue

## 1. Vue fonctionnelle globale · Une application, deux espaces

L’offre A comprend l’espace de gestion. L’offre B y ajoute l’espace client. Les deux espaces utilisent le même planning. Le paiement à distance reste une option à chiffrer.

```mermaid
flowchart LR
    APP["Arena Five"] --- C["Espace client"]
    APP --- G["Espace de gestion"]
    C --- R["Réserver un terrain"]
    C --- M["Mes réservations"]
    C --- P["Mes paiements"]
    C --- A["Mon compte"]
    G --- F["Planning et réservations"]
    G --- U["Fiches clients"]
    G --- E["Encaissements et remboursements"]
    G --- J["Historique des opérations"]
    G --- T["Paramétrage du centre"]
    style APP fill:#1e293b,stroke:#0f172a,color:#ffffff
    style C fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style G fill:#dcfce7,stroke:#16a34a,color:#14532d
    style T fill:#fef3c7,stroke:#d97706,color:#92400e
```

Le client accède à son espace personnel. Le gérant et le collaborateur partagent l’espace de gestion. Seul le gérant accède au paramétrage du centre.

| Rubrique | Actions accessibles |
|---|---|
| Client · Réserver un terrain | Consulter les disponibilités par date, durée et terrain, sélectionner un créneau libre, connaître le prix et réserver. Les coordonnées des autres clients restent invisibles. |
| Client · Mes réservations | Retrouver ses matchs passés et à venir. Déplacer ou annuler une réservation autorisée. Un déplacement consulte les mêmes disponibilités. |
| Client · Mes paiements | Régler ses acomptes si l’option est active, consulter les versements, les soldes et les remboursements. |
| Client · Mon compte | Gérer ses coordonnées, son mot de passe et ses préférences de notification. |
| Gestion · Planning et réservations | Le gérant et le collaborateur voient le planning complet, saisissent les réservations, les modifient, les annulent et bloquent des créneaux. |
| Gestion · Fiches clients | Rechercher, créer et actualiser les fiches. Vérifier les demandes de rattachement ambiguës. |
| Gestion · Encaissements et remboursements | Enregistrer les paiements individuels ou collectifs, suivre les soldes et rembourser. |
| Gestion · Historique des opérations | Consulter et filtrer le journal global en lecture seule. |
| Gestion · Paramétrage du centre | Seul le gérant modifie les tarifs, horaires et conditions d’acompte. |

Les confirmations et rappels sont automatiques. Le personnel accompagne chaque client depuis l’espace de gestion, sans se connecter à sa place.

## 2. Parcours · Comment le client réserve-t-il un terrain ?

Les flèches indiquent la suite des actions. Le client est connecté et la réservation en ligne est ouverte pour l’horaire demandé.

```mermaid
flowchart TD
    A["Ouvrir Réserver un terrain"] --> B["Choisir la date et la durée"]
    B --> C["Choisir un terrain et un horaire disponibles"]
    C --> D["Vérifier le prix et valider la demande"]
    D --> E{"Toutes les heures sont encore libres ?"}
    E -->|Non| F["Afficher les autres disponibilités sans encaisser"]
    F --> C
    E -->|Oui| G{"Acompte requis ?"}
    G -->|Non| H["Réservation confirmée"]
    G -->|Oui| I["Créneau retenu pendant le délai de paiement"]
    I --> K{"Acompte versé à temps ?"}
    K -->|Oui| H
    K -->|Non| L["Demande expirée et créneau libéré"]
```

La réservation confirmée apparaît dans « Mes réservations ». Le client peut la retrouver sans refaire le parcours de création. Le personnel peut saisir une demande par téléphone ou à l’accueil avec les mêmes contrôles de disponibilité.

À moins de dix minutes d’un match soumis à acompte, la proposition prévoit uniquement l’accueil avec encaissement immédiat. Voir la [conception fonctionnelle](../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md).

## 3. Fonctions communes · Comment les deux espaces restent-ils synchronisés ?

Chaque flèche signifie « utilise ». Le schéma montre les deux usages du planning commun.

```mermaid
flowchart TD
    C["Espace client"] -->|Consulter les disponibilités et gérer ses réservations| P["Planning et réservations"]
    G["Espace de gestion"] -->|Gérer toutes les réservations et les blocages| P
```

**Contrôle croisé à tester.** Le collaborateur bloque le terrain 2 samedi à 16 h. Le client ne peut plus le sélectionner, même si sa vue était déjà ouverte. Après déblocage, si le terrain est libre, le client peut le réserver. Sa réservation apparaît alors dans Mes réservations et dans le planning complet du personnel. Aucun autre client ne voit son identité.

### Deux demandes simultanées

Deux personnes voient le terrain 1 libre vendredi à 19 h. Karim le demande pour un habitué au téléphone. Au même moment, un client le sélectionne en ligne. Comment garantir une seule attribution, même si les deux écrans affichaient « disponible » ?

**Règle commune.** Le personnel et les clients passent par le même planning. Une consultation ne bloque rien. Au moment où la demande est enregistrée, le planning vérifie et attribue ensemble toutes les heures demandées. Seule la première attribution réussie ouvre le droit de payer ou de confirmer.

### Cartographie des échanges entre domaines — V4 · PROPOSÉE

**Fil conducteur : réserver un terrain.** Depuis la vue globale (§ 1), le client ouvre « Réserver un terrain » ou le personnel ouvre « Planning et réservations » pour saisir une réservation à l'accueil ou par téléphone. Le parcours fonctionnel (§ 2) détaille les actions du client. La cartographie ci-dessous (§ 3) montre le domaine commun mobilisé depuis ces rubriques et les échanges nécessaires à la réservation.

**Convention visuelle.** Espace client à gauche en bleu, espace de gestion à droite en vert, dans un même bandeau d'entrée orienté de gauche à droite. Les deux rubriques utilisent le planning commun représenté en dessous ; la flèche en pointillé matérialise leur jonction. Les flèches pleines indiquent les informations échangées entre les fonctions. Elles ne décrivent ni un ordre chronologique ni des autorisations d'accès. Il s'agit du cas illustré de réservation, pas d'un point d'entrée obligatoire pour toutes les actions de l'application.

```mermaid
flowchart TD
    subgraph ENT["Points d'entrée · carte globale"]
        direction LR
        EC["Espace client · Réserver un terrain"] ~~~ EG["Espace de gestion · Planning et réservations"]
    end
    ENT -.->|Même planning| R["Planning et réservations · domaine commun"]
    C["Informations clients"] -->|Identité du réservataire| R
    R -->|Montants, échéance et remboursement demandé| P["Gestion des paiements"]
    P -->|Règlements, remboursements et solde| R
    C -->|Coordonnées et préférences| N["Notifications · fonction transversale"]
    R -->|État de la réservation et échéances| N
    P -->|Résultat financier| N
    style EC fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style EG fill:#dcfce7,stroke:#16a34a,color:#14532d
```

**Lecture.** Dans les deux espaces, la consultation et l'attribution des créneaux utilisent le même planning, selon les droits du rôle. L'identité du réservataire est utilisée lors de la demande ; les paiements interviennent lorsque requis ; les notifications informent sur les résultats constatés. D'autres rubriques (par exemple « Mon compte » ou « Mes paiements ») sollicitent principalement leur propre domaine sans devoir passer par une nouvelle réservation. La [note de lecture](../decisions.md) précise la correspondance avec ces autres rubriques.

La V4 reprend les échanges V3 et la jonction avec la carte globale, avec un bandeau d'entrée en deux colonnes cohérent avec la convention visuelle demandée par le pilote. Historique : [V3](https://github.com/mcleland147/sfia-workspace/commit/5b0cc0f7c458b57e22ad270e3072489b5babc1da), [V2](https://github.com/mcleland147/sfia-workspace/commit/cf7e43af7e27e75f0c0096e376dd45e00270a169), [V1](https://github.com/mcleland147/sfia-workspace/commit/9a7c7762bbde9410df2baf6ca7c4796d64173fb4). V4 proposée, V3 remplacée comme dernier jet sans validation de fond.

| Domaine fonctionnel | Responsabilité propre |
|---|---|
| Informations clients | Conserver une fiche de référence, l'identité stable, le contact et le rapprochement vérifié avec un compte éventuel. |
| Planning et réservations | Gérer les horaires, tarifs et conditions d'acompte paramétrables uniquement par le gérant ; les appliquer aux créneaux, blocages, disponibilités et demandes. Déterminer le total, l'acompte requis et son échéance. Seul ce domaine décide de confirmer, déplacer ou annuler une réservation selon les règles métier. |
| Gestion des paiements | Suivre les acomptes, encaissements et remboursements effectifs ; déterminer les sommes nettes et le solde d'une réservation active à partir du total dû. Recevoir les montants dus, les échéances et les instructions de remboursement autorisées ; transmettre le résultat du règlement ou remboursement, l'heure effective et le solde. Ne pas attribuer, confirmer ou réactiver un créneau de sa propre initiative. Un remboursement en échec ne rouvre pas une réservation annulée. |

| Fonction transversale | Responsabilité |
|---|---|
| Connexion et droits | Identifier la personne qui agit et contrôler les actions autorisées. Le réservataire n'est pas nécessairement cette personne (réservation téléphonique). Le paramétrage commercial reste réservé au gérant. |
| Notifications | Informer sur les événements métier constatés : Planning transmet les confirmations, annulations, échéances et éléments du match ; Paiements transmet le résultat financier et les sommes ; Informations clients fournit les coordonnées et préférences applicables. Un paiement constaté ne constitue pas à lui seul une confirmation de réservation, et un remboursement ne peut être confirmé avant sa réussite. Un échec de SMS ne change pas la validité d'une réservation. |
| Historique des opérations | Tracer les opérations, leurs auteurs, heures, références et les motifs requis. Consultation globale en lecture seule par les deux rôles de gestion. |

**Exemple de cohérence (CA-03, option d'acompte active).** Le vendredi de 17 h à 19 h coûte 140 €. Planning et réservations vérifie les deux heures et protège le créneau pendant l'attente de l'acompte de 20 €. Gestion des paiements constate le règlement effectif dans le délai. Planning et réservations confirme selon la règle métier ; le solde de 120 € devient consultable par le client et le personnel habilité. La notification communique les informations appropriées. À l'accueil, le personnel enregistre le solde. Un versement effectué après expiration déclenche son remboursement sans réactivation de la demande (CA-21) ; le cas d'une confirmation bancaire retardée reste distingué, conformément à la conception.

**Lecture des fonctions transversales.** Connexion et droits et Historique des opérations s'appliquent aux trois domaines ; ils ne sont pas représentés par des flèches supplémentaires, pour conserver la lisibilité de cette vue des échanges. Le paramétrage du centre demeure dans le domaine Planning et réservations, avec des droits réservés au gérant.

**Choix proposé.** Conserver les trois domaines dans une même application, avec des responsabilités distinctes. Ni dupliquer le planning selon le canal, ni multiplier les modules techniques ni les interfaces. Aucun changement de périmètre, aucune nouvelle fonctionnalité. Ne pas confondre les trois domaines fonctionnels avec trois applications ou trois bases de données.

## Vérifier le découpage par les exceptions

| Cas de recette | Responsabilités à vérifier ensemble |
|---|---|
| CA-01 · Deux canaux concurrents | Le planning accorde une seule occupation. Le second demandeur ne reçoit ni lien de paiement ni confirmation. |
| CA-05, CA-21 · Expiration puis paiement tardif | Les réservations expirent la demande. Le planning libère seulement sa retenue. Les encaissements remboursent le versement tardif sans toucher à une autre attribution. |
| CA-06, CA-22, CA-23 · Déplacement | Protéger la réservation initiale pendant l’attente. En cas d’échec, libérer seulement le nouveau créneau. |
| CA-09, CA-14 · Terrain impraticable | Le blocage du personnel reste prioritaire après annulation. Le remboursement se suit séparément. |
| CA-15 à CA-17 · Investigation | Le collaborateur retrouve l’action du gérant. Aucun droit de modifier l’historique ni les tarifs n’en découle. |
| CA-30 à CA-34 · Client déjà connu | Le rattachement vérifié conserve la fiche et ses réservations. Un doute suspend la divulgation. |

## Périmètres et revue

L’offre A utilise le parcours interne. B ajoute l’accès autonome. Le paiement à distance peut compléter les deux, sans dupliquer les règles du planning. R2 et R5 restent à présenter à Karim. Aucune hypothèse de stockage, de prestataire ou de déploiement.

**Point ouvert AF-01.** Un client demande à passer de 17 h–19 h à 18 h–20 h sur le même terrain. Proposition à challenger — conserver 18 h–19 h, vérifier 19 h–20 h et libérer 17 h–18 h seulement si le déplacement aboutit. En cas d’échec, conserver intégralement le créneau initial.

**Verdict provisoire · INCOMPLETE.** Soumettre la cartographie V4 au pilote et examiner AF-01 avant validation finale. Les contrôles sont documentaires. Aucun test applicatif exécuté. Toute décision d’architecture structurante ou de réalisation reste hors du présent exercice de découpage.

Références en lecture seule — [routage SFIA § 6.3](https://github.com/mcleland147/sfia-workspace/blob/9d714b9728afd8a0b5097a42622f162cb8a2211f/method/sfia-fast-track/core/sfia-cycle-routing-guide.md) et [principes d’ingénierie](https://github.com/mcleland147/sfia-workspace/blob/9d714b9728afd8a0b5097a42622f162cb8a2211f/docs/foundation/sfia-engineering-principles.md). Base locale de départ b7f4af2.
