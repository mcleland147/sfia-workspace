# PL-01 · Planning journalier

[Domaine Planning et réservations](../README.md) · [Architecture technique](../../../README.md) · **V0.8 PROPOSÉE — contrat consolidé** · Cycle 06 · 30 décembre 2026

## Périmètre du premier écran

**Résultat utilisateur INC-01 (G02 validé) :** gérant ou collaborateur fictif se connecte puis ouvre Planning et réservations, voit immédiatement les disponibilités du jour sur les trois terrains et consulte d'autres dates. Référence UX-01 V1.3 validée, 1440 × 900 desktop, Inter, modes clair/sombre. Les actions de création/détail/modification/blocage et paiements ne sont pas des réalisations implicites de cette fiche ; points d'entrée réservés aux lots correspondants, explicitement non actifs si hors périmètre. Aucun écran de connexion maquetté ici : qualification du socle auth requise, pas de données réelles sans droit vérifié.

- [Planning clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-1600) / [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-2770)
- [Calendrier clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-1718) / [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-2888)
- [Autre date clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-1938) / [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-3108)
- [Retour à aujourd'hui](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-2505), uniquement dans le calendrier.

La date du 8 janvier 2027 est fictive, pas une valeur à coder comme date courante. L'adaptation téléphone, chargement/erreur/absence de données et éventuelle indication de fraîcheur sont à qualifier dans le contrat visuel ciblé, pas à inventer librement. Pas de Figma supplémentaire sans nécessité démontrée ni revue. Préserver la direction artistique et les états de la légende.

## Parcours fonctionnel

```mermaid
flowchart TD
    A["Personnel autorisé · Planning et réservations"] --> B["Jour courant : horaires et trois terrains"]
    B --> C["Jour précédent/suivant ou calendrier"]
    C --> D["Date sélectionnée"]
    D --> B
```

Navigation calendrier jour/mois/année, Revenir à aujourd'hui ferme le calendrier et actualise la grille. Pour vendredi : 14 h–minuit ; horaires varient selon le jour et configuration métier. Pastore, Beckham, Bodmer ; créneaux à l'heure, bloc d'une réservation de deux heures identifiable et distinct d'une réservation contiguë. États Libre/Réservé/Bloqué conformes à la légende. La consultation ne réserve rien. Retenue provisoire seulement si option d'acompte retenue, état visuel et logique à qualifier avant ce lot optionnel.

## Parcours technique consolidé proposé — lecture seule (G03/G05/G07/G08 validés)

```mermaid
sequenceDiagram
    actor U as Personnel fictif
    participant UI as Next.js (App Router)
    participant A as Auth Supabase local
    participant P as Service Planning serveur
    participant R as PostgreSQL local (pg)
    U->>UI: Connexion C1
    UI->>A: Authentifier
    A-->>UI: Session
    U->>UI: Ouvre planning ou change de date
    UI->>A: Vérifier session
    UI->>P: Consulter date métier
    P->>R: Vérifier profil actif/rôle
    alt Session et droits valides
        P->>R: Lire ouverture, terrains et occupations
        R-->>P: Données cohérentes
        P-->>UI: Date, plage, terrains et créneaux calculés
        UI-->>U: Grille et légende
    else Refus/session invalide ou profil inactif
        P-->>UI: Refus, aucune donnée métier
    end
```

**Contrat de lecture proposé, consolidation des orientations approuvées :**

[Modèle de données V1.0](../../../modele-donnees.md) : principe D2 validé, heures affichables calculées depuis les horaires et registre d'occupations attribuées. Cette fiche reste en lecture seule ; le schéma physique n'est pas exécuté. [ADR-002 V1.0](../../../adr/adr-002-authentification-habilitations.md) et [G05 V1.0](../../../arbitrages-cycle-06.md) : C1 validée, session/role/actif côté serveur, comptes fictifs et récupération Mailpit local. [ADR-003 V0.1](../../../adr/adr-003-persistance-locale.md) formalise les orientations SQL serveur/pg et migrations validées en G03/G04. La preuve d'autorisation technique reste à obtenir. Voir [dictionnaire Planning V1.0](../donnees-planning.md) (structure de travail validée, détails physiques ouverts) : lecture des cinq tables cœur, références vers les deux supports, aucun détail client/financier retourné.

- Entrée : route App Router `/gestion/planning?date=YYYY-MM-DD` retenue comme orientation G07 (sans API métier publique séparée). Date absente : date courante du centre ; date invalide : état d'erreur, aucune lecture des occupations pour une date non valide. Le contexte de session est vérifié côté serveur. Convention Europe/Paris pour le scénario simulé, bornes du jour correctement converties, pas de date Figma codée en dur. Accès refusé si profil interne inconnu/inactif ou session invalide.
- Lecture : service Planning appelle module d'accès PostgreSQL local via pg et rôle lecture seule, sans accès direct navigateur ; lire terrains/configuration d'ouverture et occupations/blocages de la journée dans un ensemble cohérent. Dériver l'état des heures côté service, ne pas stocker une disponibilité concurrente dans le frontend. Fin à minuit associée correctement à la journée d'ouverture ; ouvertures et heures alignées selon conception §3.
- Sortie (contrat logique, noms indicatifs) : date locale, ouverture/fermeture, terrains (id, nom, ordre), plages (début, fin, état Libre/Réservé/Bloqué, référence opaque du dossier si nécessaire et autorisée) regroupées sans fusionner deux réservations contiguës différentes. Aucune donnée client nominative/financière ni détail d'historique.
- Erreurs : accès refusé, date invalide, indisponibilité de la lecture ou état incohérent → message adéquat et possibilité de réessayer selon revue UX ; ne pas afficher par défaut « Libre » si état inconnu. Lors d'un changement rapide de date, ne pas afficher les résultats d'une ancienne requête comme actuels. Aucun write de réservation, de paiement, de blocage ou notification.
- Fraîcheur G08 : relire la source de vérité à l'ouverture, au changement de date, au retour au premier plan, toutes les 30 s pendant que la page est visible (à éprouver) et après action métier future. Pas de Realtime en INC-01, pas de cache partagé entre utilisateurs ; abandonner/ignorer les résultats obsolètes en navigation rapide. En réalisation, la lecture est indicative ; toute future réservation doit effectuer son recontrôle et attribution atomique côté service (CA-01/37).

## Critères proposés pour le premier incrément (non testés)

| ID | Preuve observable |
|---|---|
| PL-01-CA1 | Gérant et collaborateur habilités voient le même état depuis des données fictives partagées ; un accès non autorisé ne renvoie aucune donnée de gestion |
| PL-01-CA2 | Date courante, précédent/suivant et calendrier actualisent la journée et l'ouverture correcte ; Revenir à aujourd'hui uniquement dans calendrier |
| PL-01-CA3 | Affichage Libre/Réservé/Bloqué conforme aux données ; réservation 2 h regroupée distinctement ; fermeture/minuit et bornes horaires correctes (CA-02 pour règles d'ouverture) |
| PL-01-CA4 | Lecture sans écriture ; échec de lecture ne transforme pas un créneau inconnu en libre ; navigation rapide n'affiche pas une autre date comme actuelle |
| PL-01-CA5 | Revue runtime des deux thèmes et de l'écran desktop contre les frames ; adaptation téléphone qualifiée, capture avant verdict visuel fort |
| PL-01-CA6 (dérivé G08) | Page visible relue toutes les 30 secondes, au retour au premier plan et lors d'un changement de date ; pas de promesse de push instantané |
| PL-01-CA7 (dérivé G05) | Connexion et déconnexion avec les deux profils fictifs, refus profil absent/inactif ; requête directe sans autorisation et tentative d'écriture refusées ; récupération testée avec Mailpit sans e-mail sortant |

**Dépendances et gates :** orientations G01–G11 validées, ADR-003 formalisation V0.1, schéma/DDL précis à relire, preuve prérequis environnement local, contrat visuel connexion/récupération/mobile/chargement/erreur, backlog cycle 05 et GO technique distinct. Aucun code, preuve runtime, API publique ou migration ; QA cycle 09 future. Les CA6/7 sont des critères proposés issus des décisions, à reprendre dans le backlog ; non exécutés. Réserves UX-02, R2/R5 et remboursement n'empêchent pas ce cadrage de lecture. Les maquettes disponibles sont le contrat visuel de référence, non une preuve d'exécution. 
