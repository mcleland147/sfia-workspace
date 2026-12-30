# Architecture des données — V1.0

[Architecture technique](README.md) · Cycle 06 · **V1.0 VALIDÉE — principe D2 uniquement** · 30 décembre 2026 (Europe/Paris) · AT-06 · Profil Critical, proposition de modèle central et invariants de concurrence ; aucun choix physique exécuté.

## 1. Intention

ADR-001 V1.0 : Next.js/TypeScript et Supabase PostgreSQL/Auth validés comme socle de travail par Aibō. Passer du modèle métier à sept objets validé à une proposition relationnelle, sans industrialiser tous les parcours à l'avance. Le premier incrément envisagé reste PL-01, consultation du planning journalier par le personnel (données fictives, clair/sombre et navigation validées). Le périmètre A/B et l'acompte restent des arbitrages commerciaux. Aucun accès client, paiement ou notification opérationnel dans ce premier lot.

Le modèle métier décrit **ce qui existe** et ses relations. Le modèle de données définit **ce que l'on stocke** et la manière dont ces relations permettent de garantir les règles. Les tables/colonnes, types, contraintes, migrations et interfaces SQL définitifs seront qualifiés après arbitrage. L'authentification détaillée et le rattachement compte client sont un sujet distinct.

## 2. Vue relationnelle candidate (périmètre du planning)

```mermaid
erDiagram
    TERRAIN ||--o{ OCCUPATION_CRENEAU : concerne
    TERRAIN ||--o{ RESERVATION : accueille
    TERRAIN ||--o{ BLOCAGE : concerne
    CLIENT ||--o{ RESERVATION : effectue
    UTILISATEUR_INTERNE |o--o{ RESERVATION : enregistre
    UTILISATEUR_INTERNE ||--o{ BLOCAGE : declare
    RESERVATION |o--o{ OCCUPATION_CRENEAU : attribue
    BLOCAGE |o--o{ OCCUPATION_CRENEAU : immobilise
```

OCCUPATION_CRENEAU désigne un créneau horaire **attribué**, pas un horaire d'ouverture. Chaque occupation référence exactement une réservation ou un blocage (XOR, contrainte à qualifier ; le diagramme seul n'exprime pas ce XOR). Une réservation/blocage peut perdre toutes ses occupations suite à annulation ; il reste dans son historique. Les horaires d'ouverture sont une configuration du centre (un seul centre, pas de table multi-centre imposée), commune aux trois terrains. Le compte authentifié n'est pas la fiche du réservataire.

| Élément métier | Stockage proposé (noms indicatifs) | Données indispensables au modèle, pas inventaire exhaustif |
|---|---|---|
| Terrain | `terrains` | Identifiant stable, nom (Pastore, Beckham, Bodmer), ordre d'affichage à paramétrer si nécessaire |
| Horaires d'ouverture du centre | `horaires_ouverture` | Jour de semaine, heure locale début/fin, indicateur fin le jour suivant ; configuration unique partagée |
| Client | `clients` | Identifiant stable, prénom, téléphone ; e-mail facultatif pour fiche gérée par le personnel. Numéro non unique (partagé possible), sans compte obligatoire |
| Réservation | `reservations` | Identifiant/référence, client, terrain, début/fin, état métier, origine, auteur interne le cas échéant ; fiche distincte du créneau |
| Blocage | `blocages` | Identifiant, terrain, début/fin, motif, auteur, état |
| Créneau attribué | `occupations_creneaux` | Terrain, début d'heure, référence de réservation OU blocage ; allocation unique et cohérente au même terrain/heure |
| Utilisateur interne | `utilisateurs_internes` (candidat, contrat Auth à qualifier) | Identifiant lié à Auth Supabase, rôle métier gérant/collaborateur, identité attribuable ; pas de mot de passe dans la table métier |

Les autres éléments validés sont conservés dans le modèle cible : Paiement (référence réservation, montant, mode, état ; remboursements et solde net), journal (auteur/date/action/référence/motif), tarifs et conditions configurables, comptes clients, préférences et rappels, demandes de déplacement et retenues liées à l'acompte. Leur **modèle détaillé n'est pas fixé ici**. Aucun champ de paiement ou notification à créer uniquement pour PL-01. Le paiement reste le septième objet métier, pas supprimé. Les horaires d'ouverture et l'occupation sont des détails de réalisation du modèle existant, non deux nouveaux concepts métier proposés à Karim. La table de paiement ne participe jamais à l'autorité d'attribution ; les règles de confirmation via le domaine Planning seront à qualifier lorsque le lot acompte sera engagé.

## 3. Question de conception : faut-il stocker toutes les heures ?

| Option | Principe | Avantage | Limite |
|---|---|---|---|
| D1 | Précréer chaque heure pour chaque terrain et chaque jour sur un horizon glissant ; état libre/occupé/blocage | Lecture directe et verrouillage par ligne possible | Créer/maintenir les heures libres, gérer horizon, changements d'ouverture, renouvellement et cohérence des états |
| D2 | Calculer les heures affichables à partir des horaires d'ouverture ; stocker les créneaux attribués, une ligne par heure lorsqu'il y a réservation ou blocage | Pas de génération massive ni de tâche de renouvellement ; simplicité adaptée à trois terrains et pas horaire fixe | Service de lecture calcule la grille ; les changements multi-heures doivent être transactionnels ; historique et cohérence à éprouver |

**Décision Aibō — 30 décembre 2026 : « je valide d2 ». D2 VALIDÉE comme principe de représentation des disponibilités.** D1 non retenue. La validation porte sur le calcul des heures ouvertes à la demande et le stockage des seules occupations attribuées ; elle ne fige ni les tables et colonnes, ni les contrats transactionnels, ni l'authentification, ni un schéma physique ou des migrations. [Jet V0.1 préservé](https://github.com/mcleland147/sfia-workspace/commit/b4a52145825baf15e0b97278a99ad241c3381a27). Un planning de vendredi se lit en combinant les horaires de 14 h à minuit, les trois terrains, et les occupations de la journée. Libre n'est pas un état à enregistrer : c'est une heure ouverte sans occupation (sur une lecture cohérente). Hors ouverture, ne pas afficher disponible. L'identifiant de créneau est (terrain, début de l'heure réelle) ; aucune duplication des données d'autorité entre espaces de gestion/client.

Exemple fictif, Pastore vendredi :

| Heure | Référence stockée | Affichage calculé |
|---|---|---|
| 16–17 h | aucune | Libre |
| 17–18 h | Réservation AF-0007 | Réservé |
| 18–19 h | Réservation AF-0007 | Réservé |
| 19–20 h | Blocage BL-0001 | Bloqué |
| 20–21 h | aucune | Libre |

Deux lignes d'occupation de la **même réservation** pour 17–19 h. Une réservation n'est créée qu'une fois ; le planning regroupe les heures consécutives avec la même référence. Deux réservations contiguës, différentes, restent distinctes. Le blocage est un objet distinct et participe au même registre d'occupation.

## 4. Invariant structurant

- Une combinaison (terrain, début de créneau) ne peut apparaître qu'une fois dans le registre d'allocation non libérée ; une heure est soit libre (absence d'allocation + horaire ouvert), soit occupée par une seule réservation ou un seul blocage. Contrainte d'unicité sur les 2 champs non nuls proposée ; vérifier cohérence FK, XOR et terrain/période avec le dossier parent. La grille ne décide pas d'une attribution.
- Réserver deux heures : valider toutes les heures (ouverture, alignement, disponibilité) et créer le dossier et les deux occupations dans une seule opération transactionnelle. Si l'une est prise même au dernier instant, aucune création partielle. Pour un déplacement confirmé, acquisition/libération et mise à jour de la réservation dans la même transaction, traiter le chevauchement avec soi-même (CA-37), si échec aucun changement.
- Annuler/libérer ou lever un blocage : retirer les allocations qui doivent être libérées dans la même transaction que la transition métier ; ne pas effacer le dossier ni le journal. Préserver les allocations historiques des périodes effectivement occupées (ne pas les supprimer simplement parce qu'elles sont passées). La vue passée et le traitement des absences/annulations tardives doivent être qualifiés avant écriture ; pas de disponibilité fictive quand la lecture historique est inconnue.
- Lors d'un blocage impliquant déjà des réservations, empêcher les nouvelles attributions, identifier les réservations touchées, coordonner annulation et remplacement de l'occupation dans un état cohérent ; traitement d'échec/remboursement distinct. Ordre et contrat transactionnel à qualifier au lot PL-06, pas d'écrasement silencieux. Le modèle de retenue R2 (notamment ancien et nouveau créneaux et éventuel chevauchement) est à compléter avant introduction, avec même autorité d'occupation et sans invalider la réservation initiale.
- Stocker les instants de début/fin sans ambiguïté ; calcul métier selon date locale du centre, fuseau Europe/Paris candidat, passage à minuit correctement pris en compte. Ne pas coder les horaires ou terrains en dur dans l'interface. Les tarifs et conditions d'acompte restent paramétrables dans les lots concernés.
- Le serveur contrôle les droits à chaque lecture/écriture et ne renvoie au planning que les informations nécessaires. Identifiant, secrets et rôles Auth, privilèges DB/RLS et liaison compte client à traiter dans les contrats correspondants. Pas de clé privilégiée côté navigateur ni de données réelles.

## 5. Contrat de lecture PL-01 et limites du lot

1. Vérifier session et rôle de gestion.
2. Lire configuration d'ouverture, terrains et occupations pour la date métier demandée dans un ensemble cohérent, avec les références nécessaires.
3. Déduire la grille, agréger les heures d'un même dossier ; avertir en cas de donnée incohérente. Aucune opération d'écriture.
4. Retourner date, horaires, terrains, plages et états ; pas de coordonnées du client ni de données financières.
5. Preuves à obtenir avec données fictives : cas libre, réservation 2 h, blocage, réservations contiguës distinctes, vendredi jusqu'à minuit, changement jour, accès/refus, échec de lecture sans faux libre ; PL-01-CA1–5. Avant les écritures CA-01/02/37, preuve de concurrence, rollback, droits et intégrité en DB. Aucun test exécuté.

Les trois domaines restent un **seul modèle commun** : Planning (terrain/horaires, réservation, blocage, allocation), Identité (client et futur lien compte), Paiements (paiements/remboursements). Transverses : utilisateurs/droits, journal, notifications. Les relations sont conservées ; les modules ultérieurs ajouteront les structures utiles par migration versionnée après qualification sans générer des tables vides à l'avance. Pour PL-01, le périmètre exact des tables et rôles du premier lot sera confirmé par le contrat technique et l'ADR ; le modèle ci-dessus est une vue d'ensemble du sous-ensemble planning, pas un ordre de migrations.

## 6. Qualification et suite

Cycle 06, profil Critical : modèle central et intégrité concurrence, proposition documentaire uniquement. Blocs : données logiques, cohérence transactionnelle, frontières et impacts QA/sécurité ; DDL, choix accès SQL/SDK/migrations, contrats détaillés et exécution hors périmètre. Gate Aibō : D2 validée ; revue du modèle minimal, des invariants et de la correspondance à la conception fonctionnelle puis auth/droits ; gates Morris compétents pour acte structurant sur dépôt partagé, pas de GO Cursor. AT-04, R2/R5, UX-02, trop-perçu restent ouverts. Stop si divergence HEAD, compromission d'une règle métier, élargissement de lot ou contrainte non démontrable. Verdict **VALIDÉ — principe D2 uniquement / modèle détaillé à qualifier / aucun READY**. Revue via contenu, diff et journal GitHub ; seul `projects/arena-5/` sur `docs/arena-5`, main/méthode/autres projets protégés, Studio N/A.

Sources : [conception V0.2 §2–7 (modèle métier et CA)](../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md), [AF](../03-architecture-fonctionnelle/README.md), [ADR-001 V1.0](adr/adr-001-socle-technique.md), [PL-01](domaines/planning-reservations/ecrans/planning.md), [UX](../04-ux-ui/README.md), [journal](../decisions.md). Reprise GitHub HEAD `8f3be951988ea0cb974a7623aac3946693798f9f`, méthode main `c3f8895804ab0df784f16fe27775430e6e675355` ; template, routage, architecture standards, guardrails, Engineering Principles et standard ADR candidat consultés. Référence technique : [PostgreSQL — contraintes](https://www.postgresql.org/docs/current/ddl-constraints.html) et [transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html), mécanismes et non preuve d'implémentation.

V0.1 : premier jet préservé. V1.0 : première validation explicite du principe D2 par Aibō, portée limitée à la représentation des disponibilités. Les propositions de structure, détails de contraintes et droits restent à qualifier. Aucun développement autorisé.
