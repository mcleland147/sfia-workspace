# Domaine — Planning et réservations

[Architecture technique](../../README.md) · **V0.6 PROPOSÉE** · Cycle 06 · 30 décembre 2026

**Objectif :** permettre au personnel de consulter et gérer les disponibilités partagées sans doublons. Responsabilité métier AF-01/DAF-05 : déterminer disponibilités, tarifs et conditions appliquées, confirmer/déplacer/annuler et gérer les blocages. Le domaine Planning est le seul à attribuer un créneau ; les services de paiements ne le réattribuent pas. Paramétrage du centre réservé au gérant, aucune duplication des horaires/tarifs dans le domaine Paiements ou dans l'interface.

## Catalogue de fiches écran / parcours

| Fiche | Entrée | Couverture / état |
|---|---|---|
| [PL-01 · Planning journalier](ecrans/planning.md) | Espace gestion → Planning et réservations | UX-01 V1.3 validée ; premier cadrage technique PROPOSÉ |
| PL-02 · Détail réservation | Clic sur créneau réservé | UX-03 V1.0, fiche à produire au moment du lot |
| PL-03 · Création manuelle | Créneau libre ou Nouvelle réservation | UX-02 V1.1 ; confirmation/conflit V1.2-b5 et origine à qualifier avant code |
| PL-04 · Modification | Détail → Modifier | UX-05 V1.2, nominal/hausse validés, trop-perçu conditionnel ; déclinaisons restantes |
| PL-05 · Annulation | Détail → Annuler | À reprendre UX et règles applicables |
| PL-06 · Blocage / déblocage | Planning | À reprendre UX et règles |
| PL-07 · Paramétrage du centre | Navigation gérant | À concevoir, droits exclusifs gérant |
| PL-B01/B02 · Réserver un terrain / Mes réservations | Espace client | Offre B conditionnelle, à concevoir avant mise en œuvre |

Un détail ou panneau est une fiche de revue, pas nécessairement une route frontend. Encaissements/ remboursements depuis le détail sont sous responsabilité du domaine Paiements ; la fiche PL-02 y référencera les actions sans dupliquer les calculs. L’identification lors de la création appartient au domaine Identité ; le parcours PL-03 le sollicite pour une fiche vérifiée. Le journal et les notifications sont transverses.

**Données :** [modèle de données V1.0](../../modele-donnees.md) : principe D2 validé (AT-06), calcul des heures depuis l'ouverture et registre partagé des créneaux attribués. [Dictionnaire Planning V1.0](donnees-planning.md) : structure de travail validée (cinq tables cœur et deux supports, relations). G03/G04 validés : [ADR-003 persistance V0.1](../../adr/adr-003-persistance-locale.md) formalise accès SQL local et migrations. Modèle physique exact et preuves d'intégrité/accès à qualifier. G02/G07/G08 validés en orientation ; [PL-01 V0.8](ecrans/planning.md) consolide connexion/lecture, date et rafraîchissement. Le terrain et son intervalle d'occupation relèvent du Planning ; les fiches client et paiements restent dans leurs domaines.

## Échanges conceptuels

- Lecture : interface de gestion → contrôle d'accès → lecture des horaires, terrains, réservations/blocages → état dérivé par terrain/heure → affichage.
- Création : identification, vérification totale des heures et du tarif, confirmation atomique si disponible et conditions satisfaites, journal/notification après succès.
- Modification : vérification incluant chevauchement avec soi-même, protection initiale jusqu'au succès, recalcul et actualisation des deux domaines concernés, événements selon état constaté.
- Annulation/blocage : appliquer les règles et motifs, libérer seulement si aucun autre blocage/occupation ; remboursement suivi distinctement.
- Paiements : fournir la référence et le total dû ; recevoir le net effectif, sans interpréter un paiement comme confirmation autonome.

**Invariants :** horaire dans l'ouverture, heure pleine, 1 ou 2 heures consécutives du même terrain, aucune occupation active concurrente, état du planning calculé depuis la source métier ; pas d'autorité de disponibilité côté UI. Pour les retenues optionnelles R2, modélisation et affichage dépendant de l'arbitrage, ne pas maquiller une retenue en disponibilité. CA-01/02/37 à éprouver, autres critères selon lots.

**Gate :** proposition de découpage et fiche PL-01 uniquement, aucun contrat API définitif, code ni réalisation ; autres fiches créées selon besoin. Dépendances du premier lot : choix socle, modèle minimal, auth/droits, source de données et contrat visuel, backlog. R2/R5 et trop-perçu ne bloquent pas le cadrage du planning en lecture, mais les capacités concernées doivent attendre leur décision.
