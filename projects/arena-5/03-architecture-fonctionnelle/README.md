# Arena 5 · Architecture fonctionnelle

[Projet](../README.md) · Cycle 03 · 26 décembre 2026 · Profil Standard · Carte globale VALIDÉE (DAF-03, 104ed5b) · Cartographie des échanges V3 VALIDÉE (DAF-05, V9 de discussion) · AF-01 V1.0 VALIDÉE (DAF-06) · Cycle 03 clôturé avec réserves (DAF-07)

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

À moins de dix minutes d’un match soumis à acompte, la proposition R2 retenue par le pilote prévoit uniquement l’accueil : règlement intégral sur place, sans acompte distinct, puis confirmation immédiate si le terrain est libre. À confirmer avec Karim. Voir la [conception fonctionnelle](../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md).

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

### Cartographie des échanges entre domaines — V3 · VALIDÉE (DAF-05, V9 de discussion)

#### Correspondance avec la carte globale

| Espace client | Espace de gestion | Fonction principale |
|---|---|---|
| Réserver un terrain ; Mes réservations | Planning et réservations ; Paramétrage du centre (gérant uniquement) | Planning et réservations |
| Mon compte | Fiches clients | Identité et coordonnées du réservataire ; Connexion et droits pour les accès |
| Mes paiements | Encaissements et remboursements | Gestion des paiements |
| — | Historique des opérations (lecture seule) | Historique des opérations |

Les neuf rubriques sont rattachées à leur fonction principale, sans modifier les droits. Les notifications s'appliquent aux opérations des domaines concernés ; elles ne constituent pas une rubrique de navigation.

#### Échanges pour une réservation

Depuis la carte globale (§ 1, DAF-03), la réservation part de « Réserver un terrain » à gauche ou de « Planning et réservations » à droite. Les deux espaces partagent les mêmes disponibilités et le tarif appliqué. Les opérations propres à chaque espace restent dans leur colonne. Cette vue montre les échanges métier d'une réservation qui aboutit, hors exception de dernière minute (voir § 2), sans représenter des écrans ou une architecture technique.

```mermaid
flowchart TD
    subgraph ENT["Points d'entrée"]
        direction LR
        EC["Espace client · Réserver un terrain"] ~~~ EG["Espace de gestion · Planning et réservations"]
    end
    ENT --> A["Disponibilités et tarif"]
    subgraph ID["Identification"]
        direction LR
        IC["Compte client connecté"] ~~~ IG["Fiches clients"]
    end
    A --> ID
    ID -->|Identité du réservataire| R["Enregistrer la demande"]
    subgraph P["Paiement de l'acompte"]
        direction LR
        PC["Paiement en ligne"] ~~~ PG["Lien de paiement par SMS"]
    end
    R -->|Acompte requis : montant et délai| P
    R -->|Sans acompte| F["Confirmer la réservation"]
    P -->|Acompte payé à temps, solde| F
    F --> N["Confirmation au client"]
    style EC fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style IC fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style PC fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style EG fill:#dcfce7,stroke:#16a34a,color:#14532d
    style IG fill:#dcfce7,stroke:#16a34a,color:#14532d
    style PG fill:#dcfce7,stroke:#16a34a,color:#14532d
```

Le bleu correspond au client, le vert à la gestion. Les actions de chaque paire sont alternatives selon le canal d'origine ; les actions communes ne sont représentées qu'une fois.

- Pour réserver en autonomie, le compte connecté est obligatoire ; le client est identifié automatiquement, sans devoir ouvrir « Mon compte ». Il n'a pas accès à « Fiches clients », réservé au personnel. Pour une réservation par téléphone ou à l'accueil, le personnel recherche ou crée une fiche à partir des coordonnées du réservataire, avec ou sans compte client. L'exigence d'acompte est indépendante de l'existence du compte : elle dépend des règles métier du créneau et de l'option retenue.
- Disponibilités et tarif appliqué sont consultables des deux côtés. Seul le gérant peut modifier les conditions et tarifs via « Paramétrage du centre ».
- Si l'option d'acompte est active et requise, le planning revérifie et retient le créneau pendant le délai applicable. À distance, le client paie par carte en ligne (directement ou via le lien SMS envoyé automatiquement pour une réservation téléphonique). Sans acompte, confirmation immédiate si attribution réussie. Exception de dernière minute : à moins de 10 minutes d'un créneau soumis à acompte, règlement intégral à l'accueil avant confirmation, sans acompte distinct (proposition R2 à confirmer avec Karim). Refus et expiration : voir § 2.
- Les notifications utilisent les coordonnées et préférences applicables. La confirmation est envoyée après confirmation effective de la réservation.

Carte globale VALIDÉE (DAF-03). Cartographie V2 locale (V8 de discussion), validée au commit `dc27f48` (DAF-04), remplacée par V3 (V9 de discussion, DAF-05) validée par le pilote le 26 décembre 2026 : seule la modalité d'acompte côté gestion a été clarifiée dans le schéma. Les versions antérieures sont conservées dans Git. Cette validation est documentaire, ne clôt pas le cycle 03 et n'anticipe pas l'arbitrage commercial de Karim (R2).

Antériorité GitHub : [V7](https://github.com/mcleland147/sfia-workspace/commit/8ee5a37a6fb932e7124e952939946ed29a687525) est remplacée par la clarification V8 de discussion (V2 locale) ou sa révision ultérieure. Le tableau de correspondance et les responsabilités détaillées issus des V6/V7 sont conservés.

| Domaine fonctionnel | Responsabilité propre |
|---|---|
| Identité et coordonnées du réservataire | Conserver une fiche de référence, l'identité stable, le contact et le rapprochement vérifié avec un compte éventuel. Le client ne consulte que ses propres informations ; « Fiches clients » est une rubrique de gestion. |
| Planning et réservations | Gérer les horaires, tarifs et conditions d'acompte paramétrables uniquement par le gérant ; les appliquer aux créneaux, blocages, disponibilités et demandes. Déterminer le total, l'acompte requis et son échéance. Seul ce domaine décide de confirmer, déplacer ou annuler une réservation selon les règles métier. |
| Gestion des paiements | Suivre les acomptes, encaissements et remboursements effectifs ; déterminer les sommes nettes et le solde d'une réservation active à partir du total dû. Recevoir les montants dus, les échéances et les instructions de remboursement autorisées ; transmettre le résultat du règlement ou remboursement, l'heure effective et le solde. Ne pas attribuer, confirmer ou réactiver un créneau de sa propre initiative. Un remboursement en échec ne rouvre pas une réservation annulée. |

| Fonction transversale | Responsabilité |
|---|---|
| Connexion et droits | Identifier la personne qui agit et contrôler les actions autorisées. Le réservataire n'est pas nécessairement cette personne (réservation téléphonique). Le paramétrage commercial reste réservé au gérant. |
| Notifications | Informer sur les événements métier constatés : Planning transmet les confirmations, annulations, échéances et éléments du match ; Paiements transmet le résultat financier et les sommes ; le domaine d'identité du réservataire fournit les coordonnées et préférences applicables. Un paiement constaté ne constitue pas à lui seul une confirmation de réservation, et un remboursement ne peut être confirmé avant sa réussite. Un échec de SMS ne change pas la validité d'une réservation. |
| Historique des opérations | Tracer les opérations, leurs auteurs, heures, références et les motifs requis. Consultation globale en lecture seule par les deux rôles de gestion. |

**Exemple de cohérence (CA-03, option d'acompte active).** Le vendredi de 17 h à 19 h coûte 140 €. Planning et réservations vérifie les deux heures et protège le créneau pendant l'attente de l'acompte de 20 €. Gestion des paiements constate le règlement effectif dans le délai. Planning et réservations confirme selon la règle métier ; le solde de 120 € devient consultable par le client et le personnel habilité. La notification communique les informations appropriées. À l'accueil, le personnel enregistre le solde. Un versement effectué après expiration déclenche son remboursement sans réactivation de la demande (CA-21) ; le cas d'une confirmation bancaire retardée reste distingué, conformément à la conception.

**Lecture des fonctions transversales.** Connexion et droits et Historique des opérations s'appliquent aux trois domaines ; ils ne sont pas représentés par des flèches supplémentaires, pour conserver la lisibilité de cette vue des échanges. Le paramétrage du centre demeure dans le domaine Planning et réservations, avec des droits réservés au gérant.

**Choix proposé.** Conserver les trois domaines dans une même application, avec des responsabilités distinctes. Ni dupliquer le planning selon le canal, ni multiplier les modules techniques ni les interfaces. Aucun changement de périmètre, aucune nouvelle fonctionnalité. Ne pas confondre les trois domaines fonctionnels avec trois applications ou trois bases de données.

## Vérifier le découpage par les exceptions

| Cas de recette | Responsabilités à vérifier ensemble |
|---|---|
| CA-01 · Deux canaux concurrents | Le planning accorde une seule occupation. Le second demandeur ne reçoit ni lien de paiement ni confirmation. |
| CA-05, CA-21 · Expiration puis paiement tardif | Les réservations expirent la demande. Le planning libère seulement sa retenue. Les encaissements remboursent le versement tardif sans toucher à une autre attribution. |
| CA-06, CA-22, CA-23, CA-37 · Déplacement | Protéger la réservation initiale pendant l’attente ; le chevauchement avec la réservation déplacée ne constitue pas un conflit. En cas d’échec, libérer seulement la retenue supplémentaire. |
| CA-09, CA-14 · Terrain impraticable | Le blocage du personnel reste prioritaire après annulation. Le remboursement se suit séparément. |
| CA-15 à CA-17 · Investigation | Le collaborateur retrouve l’action du gérant. Aucun droit de modifier l’historique ni les tarifs n’en découle. |
| CA-30 à CA-34 · Client déjà connu | Le rattachement vérifié conserve la fiche et ses réservations. Un doute suspend la divulgation. |

## Périmètres et revue

L’offre A utilise le parcours interne. B ajoute l’accès autonome. Le paiement à distance peut compléter les deux, sans dupliquer les règles du planning. R2 et R5 restent à présenter à Karim. Aucune hypothèse de stockage, de prestataire ou de déploiement.

**AF-01 · V1.0 · VALIDÉ (DAF-06, clarification du déplacement).** Le pilote confirme le principe : déplacement possible vers un créneau disponible, impossible vers un créneau indisponible, sous réserve des conditions métier existantes. L'interface ne propose que les créneaux compatibles. Pour le déplacement autorisé de 17 h–19 h à 18 h–20 h sur le même terrain, l'heure 18 h–19 h appartenant à la réservation déplacée ne constitue pas un conflit avec elle-même. La disponibilité se vérifie donc sur 19 h–20 h dans cet exemple. Si cette heure est indisponible ou le devient avant confirmation, le déplacement n'aboutit pas ; la réservation initiale reste inchangée. Si le déplacement aboutit, libérer 17 h–18 h. Les exigences de paiement et de maintien de la réservation initiale pendant une éventuelle attente restent inchangées (CA-06/22/23). Cette précision fonctionnelle est acceptée par le pilote (V0.1 au commit `22692a5`, DAF-06) ; aucune nouvelle règle commerciale ni solution technique. Voir CA-37 dans la conception fonctionnelle.

### Revue de sortie du cycle 03 — VALIDÉE avec réserves (DAF-07)

| Attendu du guide de routage §6.3 | Éléments documentés |
|---|---|
| Rôles et droits | Carte globale DAF-03, conception §5, droits R1/R4 |
| Parcours et cas d'usage | Réserver, gérer, déplacer, annuler, encaisser, notifier ; conception §4 à 6 ; parcours §2 |
| Règles fonctionnelles et objets métier | Conception §2 à 7, modèle à sept objets, 37 critères de recette rédigés (dont CA-37 issu d'AF-01) |
| Flux et responsabilités | Planning partagé, cartographie DAF-05, responsabilités des domaines et fonctions transversales |
| Décisions et réserves | DAF-01 à DAF-06, R2/R5 Karim ; cohérence des parcours A et B sans duplication |

**Verdict validé · FUNCTIONAL ARCHITECTURE COMPLETE WITH RESERVES (DAF-07).** AF-01 V1.0 est validée. Le 26 décembre 2026, le pilote accepte de poursuivre à condition qu'il n'y ait pas d'impact bloquant et de revenir aux réserves au moment voulu. R2 (conditions d'acompte à distance) et R5 (choix A/B et option d'acompte) restent à présenter à Karim. Les arbitrages peuvent affecter les écrans et parcours conditionnels de paiement ou d'accès client, mais ne bloquent pas le planning et les usages de gestion communs. Ne pas traiter ces options comme des engagements. Les contrôles sont documentaires ; les critères ne sont pas des tests exécutés. Aucun choix de stack, stockage, prestataire ou réalisation décidé.

**Suite autorisée :** cycle 04 · UX/UI (template §4.1, routage §6.5). Commencer par le socle de gestion, commun aux offres A et B ; traiter ensuite les parcours conditionnels en fonction de R2/R5. Une application à deux espaces selon l'offre, sans engagement commercial ni choix technique.

Références en lecture seule — [routage SFIA § 6.3](https://github.com/mcleland147/sfia-workspace/blob/9d714b9728afd8a0b5097a42622f162cb8a2211f/method/sfia-fast-track/core/sfia-cycle-routing-guide.md) et [principes d’ingénierie](https://github.com/mcleland147/sfia-workspace/blob/9d714b9728afd8a0b5097a42622f162cb8a2211f/docs/foundation/sfia-engineering-principles.md). Base locale de départ b7f4af2.
