# Fiche de dépendance applicative — scénario 03

## Statut et contexte

Entrée de scénario entièrement fictive ; hypothèse de cadrage à confirmer par le Pilote. Aucun nom, chemin ou compte n'est un accès réel. Une seule application métier est modélisée : **Gestion des interventions**, utilisée par les équipes techniques.

| Élément | Valeur proposée |
|---|---|
| Partage source | Technique, sur FS-LYO-DEMO |
| Chemin UNC source | `\\FS-LYO-DEMO\Technique\Applicatif\referentiel.json` |
| Chemin UNC cible envisagé | `\\FS-CIBLE-DEMO\Technique\Applicatif\referentiel.json` |
| Identité d'accès | demo_app_service, membre de DEMO_TECH_RO |
| Usage | Lecture du référentiel JSON lors du chargement des interventions |
| Écriture | Aucune écriture requise par l'application dans ce partage |
| Mécanisme de connexion | Chemin UNC configuré dans l'application fictive ; pas de DFS existant supposé |

## Contraintes proposées

- Le fichier témoin doit rester accessible en lecture, conserver son contenu et être interprétable.
- La reconfiguration de l'UNC cible et la restauration de l'UNC source en cas de retour arrière sont à prévoir dans la conception, non exécutées sur une application réelle.
- Ne pas supposer que le changement de serveur suffit à assurer la continuité fonctionnelle.

## Cas de vérification à concevoir

- Présence, contenu et empreinte du fichier témoin avant/après transfert sur un jeu de fichiers isolé.
- Lecture et validité du JSON avec un lecteur de test local.
- Accès lecture autorisé et modification refusée pour l'identité de service **si** un véritable environnement de test compatible existe.
- Validation du changement et de la restauration de la référence UNC dans une configuration de démonstration, sans connexion réseau.
- Consigner distinctement les résultats effectivement exécutés et les contrôles simplement modélisés. Un lecteur de test ne prouve pas le fonctionnement d'une application réelle.
