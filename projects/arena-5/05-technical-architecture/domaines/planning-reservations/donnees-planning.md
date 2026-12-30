# Données — Planning et réservations · V1.0

[Domaine Planning](README.md) · [Architecture des données V1.0](../../modele-donnees.md) · [PL-01](ecrans/planning.md) · Cycle 06 · **V1.0 VALIDÉE — structure de travail du planning** · 30 décembre 2026 (Europe/Paris) · AT-07 · Critical (modèle de persistance et intégrité structurants, aucune exécution).

**Décision Aibō — 30 décembre 2026 : « ok go »**, en réponse à la proposition de valider la structure (cinq tables cœur et deux supports, responsabilités et relations) avant Auth/habilitations. Validation limitée à ce modèle de travail, pas aux noms/types physiques définitifs, migrations, algorithmes de transaction, environnement, droits techniques, ni au delivery. [Jet V0.1 préservé](https://github.com/mcleland147/sfia-workspace/commit/c64a32efad876d902f89b9bbfa782a59cd51cf7d).

## 1. Périmètre

Le pilote a validé D2 : générer les créneaux affichés à partir des horaires d'ouverture, stocker seulement les occupations attribuées. Le socle Next.js/TypeScript + Supabase PostgreSQL/Auth est validé. Ce document détaille les tables de travail retenues pour **INC-01 — planning journalier en lecture seule**, à partir de la conception fonctionnelle, de l'architecture fonctionnelle et d'UX-01 V1.3. Les données de démonstration sont fictives. On décrit une structure relationnelle adaptée au premier résultat utilisateur, pas le schéma complet de l'application. Aucun DDL ni migration dans cette proposition.

## 2. Vue relationnelle

```mermaid
erDiagram
    TERRAINS ||--o{ RESERVATIONS : concerne
    CLIENTS ||--o{ RESERVATIONS : effectue
    UTILISATEURS_INTERNES |o--o{ RESERVATIONS : enregistre
    TERRAINS ||--o{ BLOCAGES : concerne
    UTILISATEURS_INTERNES ||--o{ BLOCAGES : declare
    TERRAINS ||--o{ OCCUPATIONS_CRENEAUX : "a une allocation"
    RESERVATIONS |o--o{ OCCUPATIONS_CRENEAUX : reserve
    BLOCAGES |o--o{ OCCUPATIONS_CRENEAUX : bloque
```

`horaires_ouverture` est une configuration commune au centre, sans relation par terrain (les trois ont les mêmes horaires ; absence de multi-centre dans le périmètre). Chaque ligne d'occupation a exactement un parent : réservation **ou** blocage, jamais les deux ni aucun. Les cardinalités 0..n des occupations permettent de conserver un dossier annulé/libéré sans ligne active. Les réservations confirmées attribuent 1 ou 2 heures consécutives du même terrain, et les blocages leurs heures concernées ; la cohérence des deux représentations est imposée à chaque transaction. Le dossier contient le détail et l'historique métier ; l'occupation est l'autorité d'attribution par heure. Le diagramme ne couvre pas le cas optionnel de retenue R2, à compléter avant le lot dépendant.

| Domaine | Table | Fonction |
|---|---|---|
| Planning | terrains | Identité stable des terrains |
| Planning | horaires_ouverture | Horaire commun par jour de semaine |
| Planning | reservations | Dossier d'une réservation, terrain, dates et réservataire |
| Planning | blocages | Dossier de l'indisponibilité manuelle |
| Planning | occupations_creneaux | Une allocation horaire par terrain, réservée ou bloquée |
| Identité | clients | Fiche du réservataire indépendante de son compte |
| Transverse | utilisateurs_internes | Identité professionnelle, rôle métier et auteur des opérations |

Les cinq premières tables suffisent pour composer la grille en lecture (avec références aux deux autres pour intégrité et autorisation ; pas de divulgation des fiches clients). Les tables métier sont dans une **seule base PostgreSQL**. Les deux tables support ne constituent pas des modules séparés à déployer.

## 3. Dictionnaire minimum proposé

Clé primaire (PK) = identifiant unique de la ligne. Clé étrangère (FK) = référence vers une ligne existante d'une autre table. Les noms et types sont candidats. UUID : identifiant technique stable ; référence fonctionnelle séparée. `timestamptz` : instant réel converti selon le fuseau métier Europe/Paris proposé (non stocké comme un libellé de zone dans l'instant). Pas de mot de passe dans le modèle métier. Pas de colonnes "au cas où".

| Table | Champs proposés | Contraintes et rôle |
|---|---|---|
| terrains | id UUID ; nom texte ; ordre_affichage entier | id PK ; nom unique proposé pour le centre ; ordre lisible (Pastore, Beckham, Bodmer), non identifiant métier |
| horaires_ouverture | jour_semaine entier (1 lundi…7 dimanche) ; ouverture heure locale ; fermeture heure locale ; ferme_jour_suivant booléen | jour PK pour la configuration initiale ; bornes à l'heure pleine, plage cohérente au même jour ou jusqu'à minuit ; fermeture à 00:00 avec indicateur vrai pour vendredi/samedi ; changements datés et exceptions à qualifier avant le paramétrage PL-07, horaires actuels communs |
| clients | id UUID ; prenom texte ; telephone texte ; email texte nullable | id PK ; prénom et téléphone obligatoires pour une fiche gérée ; téléphone conservé en texte/normalisé selon future fiche, index de recherche non unique ; pas de nom de famille imposé, ni e-mail requis pour une fiche sans compte ; liaison compte futur si offre B |
| utilisateurs_internes | id UUID ; auth_user_id UUID (lien unique vers Auth, candidat) ; nom_affiche texte ; role texte ; actif booléen | id PK métier stable, auth_user_id FK proposée vers PK de l'identité Auth ; gérant/collaborateur, aucun rôle auto-attribué par l'utilisateur ; actif pour révoquer l'accès ; conserver référence historique en cas de départ ; liaison/désactivation/suppression et rétention à arbitrer au contrat Auth (ne pas effacer l'historique en cascade) |
| reservations | id UUID ; reference texte ; terrain_id UUID ; client_id UUID ; debut et fin timestamptz ; statut texte ; origine texte ; auteur_interne_id UUID | PK id, référence métier unique ; FK terrain/client/auteur ; durée 1 ou 2 h entières, même terrain ; origine telephone/accueil dans socle interne, auteur interne requis pour ces origines (auteur nul possible plus tard pour application autonome). États métier existants : confirmée/terminée/annulée/non honorée ; en attente/expirée seulement avec qualification R2. Pas de champ paiement, solde calculé plus tard. Le tarif contractuel doit être figé avant toute création réelle ; le premier jeu fictif en lecture n'en a pas besoin. Génération de référence à qualifier avant création. |
| blocages | id UUID ; terrain_id UUID ; debut et fin timestamptz ; motif texte ; auteur_interne_id UUID ; statut texte | PK id, FK terrain/auteur ; motif obligatoire ; début < fin, bornes alignées au pas horaire ; état actif/levé/arrivé à terme ; historique de modification futur. Pas de blocage réel en INC-01. |
| occupations_creneaux | terrain_id UUID ; debut_heure timestamptz ; reservation_id UUID nullable ; blocage_id UUID nullable | PK composée (terrain_id, debut_heure) ; FK terrain, et exactement un parent FK réservation/blocage (contrainte XOR) ; cohérence du terrain et de la période parent ; aucune ligne pour un créneau libre, aucune colonne statut Libre/Réservé/Bloqué. La fin est déduite d'une durée d'une heure. |

Les statuts et origines reprennent les règles validées, pas des nouveaux parcours. L'application n'exécute pas de transition en lecture seule. La stratégie d'enum/contraintes, index physique et types définitifs restent à arbitrer au contrat de persistance ; ne pas prendre ce dictionnaire pour migration exécutable. Les données d'affichage (par ex. Libre, Réservé, Bloqué, regroupement des heures et libellé du terrain) sont dérivées, non dupliquées et non écrites séparément.

## 4. Exemple de correspondance

Données de démonstration, libellés lisibles en remplacement des UUID réels.

**reservations** — une ligne :

| reference | terrain_id | client_id | debut (locale) | fin (locale) | statut |
|---|---|---|---|---|---|
| AF-0007 | Pastore (ID T01) | Fiche C01 | vendredi 08/01/2027 17 h | vendredi 08/01/2027 19 h | confirmée |

**occupations_creneaux** — deux lignes du même dossier, une ligne de blocage :

| terrain_id | debut_heure (locale) | reservation_id | blocage_id |
|---|---|---|---|
| T01 | 08/01/2027 17 h | ID de AF-0007 | — |
| T01 | 08/01/2027 18 h | ID de AF-0007 | — |
| T01 | 08/01/2027 19 h | — | ID du blocage B01 |

L'heure de 16 h ouverte n'a aucune allocation : elle est Libre. Les deux premières lignes forment un seul bloc Réservé 17–19 h dans l'interface ; la troisième, Bloqué 19–20 h. Il ne faut ni une réservation différente pour chaque heure, ni un état "Libre" préenregistré. Le calendrier de janvier 2027 sert d'exemple Figma, jamais de date courante fixe.

## 5. Règles d'intégrité et contrat de lecture

- Unicité en base sur (terrain_id, debut_heure), nécessaire pour opposer une réservation à une autre **et** à un blocage. Les deux valeurs sont non nulles. XOR et FK empêchent une allocation sans propriétaire ou avec deux propriétaires. Pour cohérence parent/terrain, préférer une contrainte référentielle composée (id parent, terrain_id) ou garantie équivalente qualifiée ; inclusion dans la période, nombre d'heures et contiguïté doivent être vérifiés au moment de la transition métier dans une transaction. Ne pas supposer qu'un CHECK local sait interroger un autre dossier. 
- Les futures opérations création, déplacement, annulation et blocage devront maintenir dossier et occupations dans la même transaction, y compris si plusieurs utilisateurs agissent simultanément, et journaliser les changements. Ne jamais libérer avant que le déplacement soit acquis (CA-37), ni supprimer une occupation passée parce que le temps s'est écoulé ; la politique de vue historique/absences et de changement des horaires sera qualifiée au moment approprié. Concurrence et rollback sont des preuves à obtenir avant écritures, pas des capacités prouvées. R2 nécessite une extension explicite des allocations temporaires, pas de simulation d'un acompte avec un blocage manuel.
- Lecture PL-01 : contrôles d'identité/droits au serveur ; date du centre → ouverture applicable → 3 terrains et allocations dans la plage → composition de la grille cohérente et regroupement par référence ; aucune mise à jour. Données de retour minimales : date, heure ouverture/fermeture, terrains et plages (début/fin, état de présentation, identifiant opaque de dossier pour futur point d'entrée de détail autorisé). Ni prénom, ni téléphone, ni solde en réponse de la grille. Ne pas afficher Libre si la lecture échoue ou une incohérence est détectée. Avant de modifier les horaires, définir stratégie effective-datée pour préserver consultation historique ; aucun besoin d'anticiper une table d'exceptions pour ce lot de lecture avec seed statique.
- Séparation stricte base de recette fictive vs réelle, secrets serveur, contrôle droits et accès minimal ; stratégie de privilèges/RLS, sessions, invitations et comptes à traiter dans le chantier Auth. Aucun champ de mot de passe ni accès client dans la présente fiche. La table métier du personnel ne remplace pas Supabase Auth.

## 6. Périmètre du premier lot, preuves et suites

Les sept tables constituent la **structure minimale de travail validée pour les données du planning** ; les cinq tables cœur sont lues, les deux supports assurent les relations et le contrôle d'accès. On ne crée pas de table paiements, remboursements, rappels, compte-client, tarifs, journal général ni retenues d'acompte pour le seul affichage. Elles restent nécessaires quand les parcours correspondants seront engagés ; elles ne sont pas supprimées du modèle métier à sept objets. Ne pas livrer de création réelle avant qualification du tarif, de la journalisation et des transactions.

Jeu de preuve fictif candidat : trois terrains ; horaires validés (L–J 14–23, V 14–00, S 10–00, D 10–22), deux personnels de recette, fiches fictives, une réservation 1 h, une 2 h, une paire de réservations contiguës, un blocage et une heure libre ; aucune donnée personnelle réelle. Seed idempotent et séparé à qualifier en delivery, pas de création réelle maintenant. Criteres PL-01-CA1–5, CA-01/02/37 avant écritures, refus d'accès non autorisé, vérification intégrité. Aucun test exécuté.

Cycle 06 Critical (données structurantes), qualification documentaire seule : modèle logique/relations, dictionnaire et invariants, conséquences QA, accès et dépendances. Aucun DDL, choix définitif de driver/SDK/migrations, déploiement, contrat d'exécution ou prompt Cursor. Gate : Aibō a validé la structure des cinq tables cœur et deux supports ; détails Auth/permissions et parcours technique de lecture, mise au point de la stratégie de persistance et environnement AT-04, backlog cycle 05, GO delivery cycle 08 distinct. Morris conserve les actes structurants sur dépôt partagé ; pas de changement doctrine. R2/R5, UX-02, trop-perçu restent ouverts. Verdict **VALIDÉ — structure de travail seulement / détail physique et réalisation non autorisés / aucun READY**. Stop si divergence HEAD, règle source modifiée, extension de périmètre, données sensibles ou risque non qualifié ; revue intégrale fichiers/diff/journal GitHub. Seul `projects/arena-5/` sur `docs/arena-5` autorisé, main/méthode/autres projets protégés, Studio N/A.

## Références

[Conception fonctionnelle §2–7](../../../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md), [AF](../../../03-architecture-fonctionnelle/README.md), [ADR-001](../../adr/adr-001-socle-technique.md), [modèle de données D2 validé](../../modele-donnees.md), [PL-01](ecrans/planning.md), [journal](../../../decisions.md). HEAD de départ `7418b5917a02c51e3a26355c49f1767ba307a971`, main `c3f8895804ab0df784f16fe27775430e6e675355` ; template canonique, routage §6.4, Architecture Standards, Engineering Principles, Repository Blueprint, Decision Engine, Rules and Guardrails, standard décision technique candidat consultés. Documentation fournisseur vérifiée le 30/12/2026 : [PostgreSQL contraintes](https://www.postgresql.org/docs/current/ddl-constraints.html), [PostgreSQL types temporels](https://www.postgresql.org/docs/current/datatype-datetime.html), [Supabase gestion des utilisateurs](https://supabase.com/docs/guides/auth/managing-user-data). Sources de capacités, non preuve de réalisation. 

V0.1 : premier jet préservé. V1.0 : première validation explicite de la structure de travail ; noms/types/contraintes physiques candidats et réserves maintenus.
