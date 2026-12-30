# PL-01 · Planning journalier

[Domaine Planning et réservations](../README.md) · [Architecture technique](../../../README.md) · **V0.7 PROPOSÉE** · Cycle 06 · 30 décembre 2026

## Périmètre du premier écran

**Résultat utilisateur :** gérant ou collaborateur ouvre Planning et réservations, voit immédiatement les disponibilités du jour sur les trois terrains et consulte d'autres dates. Référence UX-01 V1.3 validée, 1440 × 900 desktop, Inter, modes clair/sombre. Les actions de création/détail/modification/blocage et paiements ne sont pas des réalisations implicites de cette fiche ; points d'entrée réservés aux lots correspondants, explicitement non actifs si hors périmètre. Aucun écran de connexion maquetté ici : qualification du socle auth requise, pas de données réelles sans droit vérifié.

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

## Parcours technique logique proposé — lecture seule

```mermaid
sequenceDiagram
    actor U as Personnel
    participant UI as Interface planning
    participant A as Autorisation
    participant P as Service Planning
    participant R as Données de référence
    U->>UI: Ouvre planning ou change de date
    UI->>P: Consulter planning pour la date
    P->>A: Vérifier session et rôle de gestion
    alt Accès autorisé
        P->>R: Lire horaires, terrains, occupations, blocages
        R-->>P: Données cohérentes
        P-->>UI: Date, plage, terrains et créneaux calculés
        UI-->>U: Grille et légende
    else Refus ou session absente
        P-->>UI: Accès refusé sans données métier
    end
```

**Contrat logique (socle ADR-001 V1.0 validé ; pas de route HTTP ni de schéma physique décidé) :**

[Modèle de données V1.0](../../../modele-donnees.md) : principe D2 validé, heures affichables calculées depuis les horaires et registre d'occupations attribuées. Cette fiche reste en lecture seule et proposée ; ni le schéma physique ni les contrats détaillés ne sont validés. [ADR-002 V1.0](../../../adr/adr-002-authentification-habilitations.md) : C1 validée (e-mail et mot de passe individuels), session vérifiée et rôle/état actif contrôlés côté serveur proposés ; aucune autorisation technique encore validée. Voir [dictionnaire Planning V1.0](../donnees-planning.md) (structure de travail validée, détails physiques ouverts) : lecture des cinq tables cœur, références vers les deux supports, aucun détail client/financier retourné.

- Entrée : date métier du centre, contexte de session ; le serveur/service est l'autorité d'accès. Fuseau du centre Europe/Paris proposé à confirmer dans le paramétrage, cohérent avec le contexte français simulé.
- Lecture : terrains/configuration d'ouverture et données d'occupation/blocage de la journée ; dériver l'état des heures côté service, ne pas stocker une disponibilité concurrente dans le frontend. Fin à minuit associée correctement à la journée d'ouverture ; ouvertures et heures alignées selon conception §3.
- Sortie : date, ouverture/fermeture, terrains avec identité stable et libellé, plages/états regroupés par réservation ou blocage ; données d'affichage minimales, pas de coordonnées client en grille, référence utile au futur détail si autorisée.
- Erreurs : accès refusé, date invalide, indisponibilité de la lecture ou état incohérent → message adéquat et possibilité de réessayer selon revue UX ; ne pas afficher par défaut « Libre » si état inconnu. Lors d'un changement rapide de date, ne pas afficher les résultats d'une ancienne requête comme actuels. Aucun write de réservation, de paiement, de blocage ou notification.
- Fraîcheur : relire la source de vérité à l'ouverture, au changement de date et après action future ; la stratégie d'actualisation multi-utilisateur sera arbitrée (rafraîchissement proportionné plutôt que promettre du push temps réel). En réalisation, la lecture est indicative ; toute future réservation doit effectuer son recontrôle et attribution atomique côté service (CA-01/37).

## Critères proposés pour le premier incrément (non testés)

| ID | Preuve observable |
|---|---|
| PL-01-CA1 | Gérant et collaborateur habilités voient le même état depuis des données fictives partagées ; un accès non autorisé ne renvoie aucune donnée de gestion |
| PL-01-CA2 | Date courante, précédent/suivant et calendrier actualisent la journée et l'ouverture correcte ; Revenir à aujourd'hui uniquement dans calendrier |
| PL-01-CA3 | Affichage Libre/Réservé/Bloqué conforme aux données ; réservation 2 h regroupée distinctement ; fermeture/minuit et bornes horaires correctes (CA-02 pour règles d'ouverture) |
| PL-01-CA4 | Lecture sans écriture ; échec de lecture ne transforme pas un créneau inconnu en libre ; navigation rapide n'affiche pas une autre date comme actuelle |
| PL-01-CA5 | Revue runtime des deux thèmes et de l'écran desktop contre les frames ; adaptation téléphone qualifiée, capture avant verdict visuel fort |

**Dépendances et gates :** cadrage global AT-01/02/03, choix techniques/ADR et modèle minimal (terrain, horaires, occupation/blocage, rôles ; schéma définitif à arbitrer), accès sécurisé ou contrat de test explicitement isolé sans données réelles, backlog cycle 05, preuve d'environnement, contrat visuel et GO delivery cycle 08. Aucun code, preuve runtime, API finale ni validation du modèle ; QA cycle 09 future. Réserves UX-02, R2/R5 et remboursement n'empêchent pas ce cadrage de lecture. Les maquettes disponibles sont le contrat visuel de référence, non une preuve d'exécution. 
