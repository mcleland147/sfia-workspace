# Arena 5 · UX/UI

[Projet](../README.md) · Cycle 04 · Standard · **V0.1 · PROPOSÉ · 26 décembre 2026**

## Objectif du cycle

Transformer l'architecture fonctionnelle clôturée avec réserves (DAF-07) en parcours et écrans utilisables. Le pilote apprend à arbitrer l'expérience utilisateur ; ChatGPT produit les jets documentaires. Aucune maquette existante dans le dossier Arena 5.

- Socle : espace de gestion pour le gérant et le collaborateur, mobile et ordinateur d'accueil. Les deux offres A/B partagent ces usages.
- Extensions conditionnelles : accès client (B) et acompte à distance (R2/R5). Elles restent des options à qualifier et ne doivent pas empêcher la progression du socle.
- Résultat attendu, proportionné à l'exercice : parcours, écrans clés, règles UX et composants utiles, écarts, décisions de design, contraintes d'interface. D'abord le parcours et la structure, puis une revue visuelle Figma (frames/dimensions à confirmer) avant tout code ; aucun design system complet imposé. Contrat visuel et comparaison runtime lors de l'exécution future, pas de verdict visuel fort à ce stade. Pas de backlog, choix de stack, stockage, paiement fournisseur, livraison ou engagement commercial.
- Sources : [cadrage](../01-cadrage/cadrage.md), [conception](../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md), [architecture](../03-architecture-fonctionnelle/README.md). Méthode officielle en lecture seule à `9d714b9728afd8a0b5097a42622f162cb8a2211f` : template §4.1, routing §6.5, Engineering Principles, Knowledge Layer §6. Les standards de reprise UX/UI et de design Figma (drafts) éclairent la progression, sans leur attribuer un statut de baseline. Dossier `04-ux-ui/` cohérent avec les trois dossiers précédents ; destination projet au sens du routage.
- Gates : revue humaine par le pilote de chaque proposition ; arbitrages Karim avant de figer les écrans/options concernés ; sortie du cycle selon les livrables et preuves (DESIGN READY / DESIGN READY WITH RESERVES / NEEDS DESIGN ARBITRATION). Aucun READY aujourd'hui. Le seul périmètre d'écriture est Arena 5 sur sa branche dédiée ; aucun Cursor, code, PR, merge, main ni outil externe modifié. Stop en cas de divergence Git ou décision métier nécessaire non qualifiée.

## UX-01 · Planning et réservations — premier jet V0.1

**Question à résoudre :** quelle vue de planning permet au personnel de voir immédiatement ce qui est libre ou occupé, pour gérer une demande au téléphone ou à l'accueil ?

Point d'entrée : « Planning et réservations » de l'espace de gestion, dans la carte DAF-03. Les deux membres du personnel doivent pouvoir consulter le même planning et agir selon les droits validés. Trois terrains identiques ; départs à l'heure pleine, réservations d'une ou deux heures. La disponibilité réelle reste déterminée par les horaires, réservations et blocages.

| Option | Avantage | Limite |
|---|---|---|
| A · Vue journalière, trois terrains côte à côte | Comparer les terrains à un horaire donné et agir rapidement | Changer de date pour voir les jours suivants ; adapter l'affichage mobile |
| B · Vue hebdomadaire par terrain | Aperçu des disponibilités sur plusieurs jours | Changer de terrain pour comparer simultanément ; davantage de navigation pour une demande immédiate |

**Recommandation : A** comme vue principale, avec changement de date simple. Une vue semaine supplémentaire n'est pas nécessaire au premier jet ; l'intérêt reste à challenger. A et B ci-dessus sont des options de représentation UX, sans rapport avec les offres commerciales A/B.

### Aperçu fonctionnel basse fidélité — illustration fictive

**Planning et réservations · Vendredi · ‹ Aujourd'hui ›**

| Heure | Terrain 1 | Terrain 2 | Terrain 3 |
|---|---|---|---|
| 16 h–17 h | Libre | Réservé | Libre |
| 17 h–18 h | Réservé | Libre | Bloqué |
| 18 h–19 h | Réservé | Libre | Bloqué |
| 19 h–20 h | Libre | Réservé | Libre |

Extrait, pas une journée entière ni un relevé de réservation réel. Les créneaux réservés de 17 h à 19 h sur le terrain 1 illustrent une même réservation de deux heures. Les cases bloquées de 17 h à 19 h sur le terrain 3 illustrent une même indisponibilité. Une réservation future peut couvrir deux créneaux consécutifs ; la vue détaillée devra la rendre intelligible comme une seule réservation.

- Libre : accès à la création d'une réservation, avec revérification de la disponibilité de toutes les heures demandées.
- Réservé : ouvrir la réservation et ses actions autorisées.
- Bloqué : ouvrir le motif et les actions autorisées de gestion du blocage.
- Si l'option d'acompte est retenue, distinguer la retenue provisoire des créneaux libres et réservés ; cette variante est liée à R2/R5. Les états de règlement restent distincts des états d'occupation.
- La couleur ne sera pas la seule indication de statut. Aucun choix de disposition mobile, de densité, de détail de carte, de charte ou de composant définitif n'est arrêté ici.

Sources de vérification : règles de planning §3–4, droits §5, DAF-03/05/06, CA-01/02/09/37. Aucune nouvelle exigence métier ; aucun test exécuté. L'échange suivant porte uniquement sur la vue principale du planning : la disposition quotidienne des trois terrains est-elle la plus utile au personnel ?
