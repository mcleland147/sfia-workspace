# Cadrage métier et processus actuel

[Retour au projet](../README.md) · Cycle 01 validé par le pilote

## Processus actuel (AS-IS)

```mermaid
flowchart TD
 A["Demande par téléphone ou WhatsApp"] --> B["Vérifier l’agenda papier"]
 B --> C{"Terrain libre ?"}
 C -->|Non| D["Pas de confirmation"]
 C -->|Oui| E["Noter prénom, téléphone et créneau"]
 E --> F["Confirmer oralement ou par message"]
 F --> G{"Suite de la réservation"}
 G -->|Modification| B
 G -->|Annulation| H["Corriger l’agenda"]
 G -->|Absence| I["Créneau potentiellement perdu"]
 G -->|Présence| J["Accueillir les joueurs et attribuer le terrain"]
 J --> K["Encaisser après le match"]
 K --> L["Cocher la réservation une fois réglée"]
```

## Deux offres à comparer

| Offre | Résultat attendu |
|---|---|
| A · Personnel | Partager un planning fiable sur mobile et ordinateur, gérer à distance les réservations et blocages, suivre les sommes encaissées et retrouver les opérations. |
| B · Personnel et clients | Ajouter à A la réservation autonome, l’accès à ses propres réservations et la gestion des modifications et annulations selon les règles définies. |

Chiffrer séparément les acomptes à distance, envisageables dans les deux offres. Préserver la prise de réservation téléphonique. Vérifier la disponibilité de chaque heure demandée, y compris lorsque deux personnes réservent simultanément.

## Contraintes et limites

Budget indicatif de 4 000 €, jusqu’à 5 000 € si l’accès autonome le justifie. Objectif d’un mois avec souplesse. Distinguer réalisation, frais récurrents et assistance ponctuelle. Aucun engagement ferme de coût ou de délai.

Les anciennes réservations, les tableaux de bord analytiques et l’export sont hors périmètre. Reprendre manuellement les réservations futures et rapprocher le planning de l’agenda avant ouverture. Le choix commercial entre A et B reste à Karim.
