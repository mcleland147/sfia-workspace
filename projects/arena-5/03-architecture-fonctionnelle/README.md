# Arena 5 · Architecture fonctionnelle

[Projet](../README.md) · Cycle 03 · 25 décembre 2026 · Profil Standard · Découpage retenu · AF-01 en revue

## Une application, deux espaces, un planning partagé

Dans l’offre B, les trois rôles accèdent au même domaine Planning et réservations. L’offre A conserve uniquement l’espace de gestion.

```mermaid
flowchart TD
    C["Client"] --> EC["Espace client"]
    K["Karim, gérant"] --> EG["Espace de gestion"]
    L["Collaborateur"] --> EG
    EC --> R["Réserver un terrain"]
    EC --> M["Mes réservations"]
    EG --> G["Gérer le planning et les réservations"]
    R --> P["Planning et réservations partagés"]
    M --> P
    G --> P
```

| Rubrique | Actions accessibles |
|---|---|
| Client · Réserver un terrain | Consulter les disponibilités par date, durée et terrain, sélectionner un créneau libre, connaître le prix et réserver. Les coordonnées des autres clients restent invisibles. |
| Client · Mes réservations | Retrouver ses matchs passés et à venir. Déplacer ou annuler une réservation autorisée. Un déplacement consulte les mêmes disponibilités. |
| Client · Mes paiements et Mon compte | Régler ses acomptes, consulter ses paiements et gérer ses coordonnées et préférences. |
| Gestion · Planning et réservations | Le gérant et le collaborateur voient le planning complet, saisissent les réservations, les modifient, les annulent et bloquent des créneaux. |
| Gestion · Encaissements et historique | Le personnel enregistre les paiements, rembourse et consulte le journal global en lecture seule. |
| Gestion · Paramétrage du centre | Seul le gérant modifie les tarifs, horaires et conditions d’acompte. |

Les rôles internes assistent les clients depuis la gestion. Ils ne donnent aucun accès à leur espace personnel.

**Contrôle croisé à tester.** Le collaborateur bloque le terrain 2 samedi à 16 h. Le client ne peut plus le sélectionner, même si sa vue était déjà ouverte. Après déblocage, si le terrain est libre, le client peut le réserver. Sa réservation apparaît alors dans Mes réservations et dans le planning complet du personnel. Aucun autre client ne voit son identité.

## Question de conception

Deux personnes voient le terrain 1 libre vendredi à 19 h. Karim le demande pour un habitué au téléphone. Au même moment, un client le sélectionne en ligne. Comment garantir une seule attribution, même si les deux écrans affichaient « disponible » ?

**Règle commune.** Le personnel et les clients passent par le même planning. Une consultation ne bloque rien. Au moment où la demande est enregistrée, le planning vérifie et attribue ensemble toutes les heures demandées. Seule la première attribution réussie ouvre le droit de payer ou de confirmer.

## Responsabilités

| Domaine fonctionnel | Décide ou conserve | Résultat transmis |
|---|---|---|
| Clients et accès | Identité stable du client, compte éventuel, droits et coordonnées vérifiées | Qui agit, pour quel réservataire et avec quels droits |
| Planning et réservations | Terrains, horaires, disponibilités, blocages, durée, tarif, acompte requis, échéance, déplacements et annulations | Attribution de toutes les heures ou refus sans occupation partielle, état et montant exigible |
| Encaissements | Acomptes, règlements individuels, sommes remboursées et solde | Résultat du règlement et montant net encaissé |

Les notifications et le journal accompagnent ces trois domaines. Un échec de SMS ne change pas la validité d’une réservation. Un remboursement en échec ne rouvre pas une réservation annulée. Les accès au journal restent en lecture seule pour le personnel.

## Parcours commun

```mermaid
flowchart TD
    A["Personnel au téléphone ou à l’accueil"] --> C["Demande de réservation"]
    B["Client connecté · offre B"] --> C
    C --> D{"Le planning peut-il attribuer toutes les heures ?"}
    D -->|Non| E["Refuser sans encaisser et proposer des disponibilités"]
    D -->|Oui| F{"Acompte à distance requis ?"}
    F -->|Non| G["Confirmer la réservation"]
    F -->|Oui| H["Retenir le créneau et demander le paiement"]
    H --> I{"Paiement à temps ?"}
    I -->|Oui| G
    I -->|Non| J["Expirer la demande et libérer la retenue"]
```

Le parcours suppose le canal autorisé et les règles de délai appliquées. À moins de dix minutes d’un match soumis à acompte, la proposition prévoit uniquement l’accueil avec encaissement immédiat. Les règles détaillées restent dans la [conception fonctionnelle](../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md).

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

**Verdict provisoire · INCOMPLETE.** Examiner AF-01 avant validation finale. Les contrôles sont documentaires. Aucun test applicatif exécuté. Toute décision d’architecture structurante ou de réalisation reste hors du présent exercice de découpage.

Références en lecture seule — [routage SFIA § 6.3](https://github.com/mcleland147/sfia-workspace/blob/9d714b9728afd8a0b5097a42622f162cb8a2211f/method/sfia-fast-track/core/sfia-cycle-routing-guide.md) et [principes d’ingénierie](https://github.com/mcleland147/sfia-workspace/blob/9d714b9728afd8a0b5097a42622f162cb8a2211f/docs/foundation/sfia-engineering-principles.md). Base locale de départ b7f4af2.
