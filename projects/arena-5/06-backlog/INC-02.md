# Arena Five · INC-02 — Backlog

**V1.0 VALIDÉE — périmètre et critères d'acceptation** · 1er janvier 2027 (Europe/Paris) · Cycle 05 ciblé · Profil Standard · AP-01 (local fictif).
[Projet](../README.md) · [Contrat UX/UI INC-02](../04-ux-ui/INC-02.md) · [Clôture INC-01](../08-delivery/INC-01-closure-report.md)

## Objectif et périmètre

À partir du planning en lecture seule de l'INC-01, le personnel peut gérer de bout en bout les réservations internes : consulter, créer, modifier, annuler, bloquer/débloquer, enregistrer les mouvements financiers, consulter la trace, simuler les communications. 5 EPICs / 10 US prioritaires du même incrément ; implémentation progressive et recette groupée. Gérant et collaborateur actifs ont les mêmes droits opérationnels ; pas de compte client en autonomie, option acompte distant, paiement réel, SMS/e-mail réel, reportings ni paramétrage commercial, ni déploiement. R2/R5 restent à arbitrer par Karim pour un usage commercial ; aucun engagement commercial n'est pris.

**Décisions du pilote (GO groupé)** : remboursement du montant net versé par le client hors scénario d'acompte même si l'annulation est tardive ; annulation imputable au centre : l'intégralité du net versé. Motif d'annulation et de dérogation explicite. Restituer au payeur d'origine (qui peut être un joueur distinct du réservataire), avec référence au moyen de paiement d'origine. Tracer l'exécution effective du remboursement séparément. Ces règles ne modifient pas les règles futures de l'acompte. Pour l'exercice, données fictives et simulation de toute frontière externe.

## Backlog ordonné

| EPIC | US | Intitulé | Priorité |
|---|---|---|---|
| EPIC-03 · Gestion des réservations | US-06 | Consulter le détail d'une réservation | Must |
| EPIC-03 | US-07 | Créer une réservation manuelle | Must |
| EPIC-03 | US-08 | Modifier une réservation | Must |
| EPIC-03 | US-09 | Annuler une réservation | Must |
| EPIC-04 · Blocage / déblocage | US-10 | Bloquer un ou plusieurs créneaux | Must |
| EPIC-04 | US-11 | Débloquer un créneau | Must |
| EPIC-05 · Mouvements financiers | US-12 | Enregistrer un encaissement | Must |
| EPIC-05 | US-13 | Enregistrer un remboursement et suivre les régularisations | Must |
| EPIC-06 · Historique et suivi financier | US-14 | Consulter et filtrer le journal | Must |
| EPIC-07 · Notifications locales | US-15 | Simuler notifications et rappels | Must |

Aucune estimation ou vélocité déduite des maquettes. La taille et les dépendances techniques seront vérifiées avant mandat de développement ; le pilote valide ce périmètre, non le délai.

## Critères d'acceptation (étant donné / quand / alors)

### US-06 — Détail réservation
En tant que membre du personnel habilité, je veux consulter une réservation pour comprendre son occupation et les actions possibles.
- Réservation active depuis le planning : à l'ouverture, afficher référence, état, réservataire, téléphone, canal, terrain, jour, début/fin/durée, total, encaissé net et solde.
- Une réservation de deux heures est un seul dossier ; les actions sont cohérentes avec l'état et les droits des deux rôles, y compris via URL directe.
- Une réservation annulée reste accessible par historique et finance ; pas par un créneau à nouveau libre. Erreur, absence et accès refusé distincts ; aucune fausse disponibilité.

### US-07 — Création manuelle
En tant que membre du personnel, je veux enregistrer une réservation téléphone ou accueil afin de réserver un terrain sans doublon.
- Depuis un créneau libre ou nouvelle réservation : sélectionner date, terrain, début à l'heure pleine, 1 h ou 2 h consécutives sur le même terrain. Valider chaque heure selon ouverture Europe/Paris (lun-jeu 14–23, ven 14–24, sam 10–24, dim 10–22). Tarif en semaine avant 18 h 60 €/h, dès 18 h 80 €/h, weekend 80 €/h ; ex. ven 17–19 = 140 €, sans acompte distant.
- Rechercher par téléphone, vérifier la fiche, réutiliser si identité confirmée ; prénom et téléphone obligatoires, e-mail facultatif. Numéro partagé/ambigu : aucune fusion implicite ; choisir une fiche vérifiée ou créer une fiche distincte si justifié.
- Confirmer atomiquement après nouveau contrôle serveur de disponibilité ; deux demandes simultanées : une seule gagnante (CA-01). Heures hors ouverture ou départ à 17 h 30 : refus intégral (CA-02). Préserver saisie sur conflit, pas de fiche/occupation/journal/notification de succès orphelins. Une confirmation réelle locale produit une référence et met à jour le planning.

### US-08 — Modification
En tant que membre du personnel, je veux déplacer ou ajuster une réservation afin de tenir compte des demandes du client.
- À 24 h et au-delà, déplacement normal ; à moins de 24 h, dérogation explicitement confirmée et motif obligatoire pour chaque rôle (CA-10). Afficher avant/après, recalculer la durée et le prix.
- Modification de terrain, date ou horaire : vérifier les nouvelles heures sans considérer les heures de la réservation initiale comme conflit avec elle-même (CA-37). Transaction unique ; si indisponibilité ou échec, conserver intégralement l'ancienne réservation et ses données.
- Les paiements restent rattachés au même dossier. En cas de tarif inférieur au net encaissé, afficher le trop-perçu à régulariser et pas de solde négatif, sans débit automatique ; traiter via US-13. Actualiser le planning, tracer et replanifier les notifications après succès.

### US-09 — Annulation
En tant que membre du personnel, je veux annuler une réservation avec ses conséquences visibles.
- Choisir origine client/centre, saisir motif, voir conséquences avant confirmation ; annulation tardive motivée. Hors option acompte : client ou centre, remboursement du net effectivement encaissé, aucun frais retenu ; si aucun versement, aucun remboursement.
- Après confirmation réussie : dossier annulé, historique accessible, créneaux libérés seulement en l'absence d'occupation/blocage actif ; total à régulariser séparé du solde à encaisser. Aucun remboursement présenté comme réalisé tant qu'il ne l'est pas (CA-14).
- Échec ou état concurrent : aucun changement partiel ; ne pas réattribuer automatiquement. Notification annulation et remboursement effectif distincts.

### US-10 — Blocage
En tant que membre du personnel, je veux bloquer des heures sur un terrain afin d'interdire une réservation indisponible.
- Définir intervalle d'heures contiguës dans les ouvertures, terrain et motif ; sans réservation, confirmation explicite, les heures deviennent Bloqué.
- Si réservations impactées : montrer la liste, conséquences et remboursements ; confirmation spécifique des annulations imputables au centre. Réservation déjà modifiée/occupation concurrente : recharger, ne pas appliquer un état obsolète.
- Création du blocage et annulations sont atomiques. Si échec, préserver état initial ; si succès, blocage maintenu même si remboursement reste dû (CA-09, CA-14). Journal par acteur et dossiers liés, pas de replanification automatique des matchs.

### US-11 — Déblocage
En tant que membre du personnel, je veux remettre un terrain à disposition quand le motif disparaît.
- Sur blocage actif, afficher terrain/date/heures/motif, demander un motif de déblocage et confirmation. Après succès, recalculer disponibilité selon horaires et toutes les occupations restantes.
- Ne pas ressusciter une réservation annulée ni effacer remboursements/journal ; en cas d'échec, blocage initial inchangé. Tracer l'auteur et l'opération.

### US-12 — Encaissement
En tant que membre du personnel, je veux enregistrer les règlements effectifs de plusieurs joueurs pour connaître le reste à payer.
- Saisir montant strictement positif en centimes, moyen carte/espèces, payeur identifiable et référence utile ; enregistrer seulement après réception effective simulée (pas de collecte de données carte). Paiement partiel ou intégral, total des versements net de remboursements, reste dû exact (adapter CA-07 hors acompte).
- Refuser un montant supérieur au solde serveur, réservation non éligible, doublon ou soumission répétée. En concurrence, vérifier le solde dans la transaction ; recharger si changé. État incertain : consulter le résultat plutôt que ressoumettre à l'aveugle.
- Confirmation seulement après écriture effective, référence et journal visibles, sans transfert monétaire. Aucun échec ne doit modifier partiellement le solde.

### US-13 — Remboursement et dossiers à régulariser
En tant que membre du personnel, je veux suivre une dette de remboursement et constater sa restitution au bon payeur.
- Dossier annulé ou réduit avec excédent : afficher montant dû, mouvements source, payeur et mode d'origine ; remboursement partiel possible, affectation à un règlement source. Montant >0, au plus net remboursable du paiement source et de la dette, jamais plus que les sommes réellement reçues. Aucun remboursement pour dossier sans versement.
- Rembourser le payeur d'origine, pas nécessairement le réservataire, et prendre le moyen d'origine comme référence ; motif obligatoire. Différencier non effectué/en attente, échec et effectivement enregistré ; aucun déclenchement automatique d'un paiement réel. En cas de paiement fractionné, distinguer chaque payeur et mouvement.
- Liste des dossiers à régulariser, recherche/référence depuis l'historique, maintien du suivi tant que dette positive. Écriture idempotente et transactionnelle (référence source, montant, acteur, motif, date), mise à jour des montants ; confirmation de remboursement séparée de l'annulation. CA-14 et CA-15.

### US-14 — Historique
En tant que gérant ou collaborateur, je veux retrouver les opérations réalisées par chaque membre du personnel.
- Vue globale en lecture seule pour les deux rôles, filtres par période (7, 30, 90 jours, année), opération, auteur et référence ; affichage date/heure locale, auteur individuel identifiable, motif, référence, état avant/après selon action. Les événements système sont identifiés comme tels.
- Détail accessible pour réservation annulée ou blocage levé. Aucun résultat et erreur de lecture distincts. Aucune modification ni suppression d'une entrée par l'un ou l'autre rôle (CA-15 à CA-17) ; correction éventuelle crée une nouvelle opération.
- Journal métier des écritures réussies cohérent avec leur transaction ; une opération refusée n'est pas présentée comme réussie.

### US-15 — Communications simulées
En tant que membre du personnel, je veux vérifier les confirmations et rappels locaux afin de préparer leur future automatisation sans envoi externe.
- Confirmation/modification : terrain, date, horaires, total, versé net, solde. Annulation distincte d'un remboursement effectif. Client sans compte : SMS simulé (téléphone) ; aucun SMS ou mail réel, aucun fournisseur. États visibles (généré/simulé, prévu, annulé, échec) clairement libellés, pas de fausse délivrabilité.
- Après réussite de la transaction, programmer rappels à 48 h / 12 h en Europe/Paris, dans [8 h, 21 h] ; avancer au dernier 21 h précédent si hors plage. Ignorer échéances déjà passées après ajustement ; moins de 12 h avant début = confirmation seule. Ex. match 10 janvier 17 h : 8 janvier 17 h et 9 janvier 21 h. Retester CA-12, CA-24–27.
- Après déplacement recalculer les échéances et révoquer celles de l'ancien horaire ; après annulation révoquer les rappels. Aucun doublon après relance ; erreur de communication visible sans invalider la transaction réussie. Ne pas traiter la relance manuelle réelle ou les préférences client comme un acquis.

## Préparation delivery — gates avant les écritures métier

- Base documentaire `6ca553fa59179f8664f66c1c2b33753dc7b96b9b` et main technique `3e3669eae235b3ae6800fffccb6a86c289942546` vérifiés à la reprise. État local à demander à Cursor avant tout mandat ; ne pas présumer que l'environnement court toujours. Ne pas réinitialiser les données de l'INC-01.
- Relire DDL/architecture physique, plan de migrations additif et stratégie d'isolation des fixtures, preuves de conservation exacte et d'atomicité/rollback, snapshot cohérent G07, concurrence CA-01/CA-02/CA-37, autorisations serveur et protection du journal. Les contrôles exacts et le périmètre autorisé seront qualifiés dans le contrat de réalisation ; aucun nouveau choix de stack à ce stade.
- Plan proposé : US06/07 (détail puis création), US08/09/10/11 (mutations d'occupation), US12/13 (flux financiers), compléter US14/15 en transversal dès les premières mutations ; parcours verticaux, pas dix mini-cycles documentaires. Recette ciblée puis groupée, contrôle INC-01 non-régression, capture des parcours critiques en deux thèmes et mobile ; erreurs, cohérence transactionnelle et accès direct contrôlés.
- Definition of Done : critères vérifiés par preuves runtime locales, règles et concurrence testées, non-régression INC-01, comparaison UX (captures), build/lint/typecheck et tests pertinents, protections serveur, aucun secret, review pack/handoff complet, recette pilote et décision avant publication technique/PR/merge selon mandat distinct. Les gates de sécurité, QA et intégration restent applicables.
- Aucun développement ni migration exécuté dans ce cycle. Pas de branche technique, PR, merge, paiement ni communication réelle. Réserves du contrat UX (couverture mobile ciblée et comparaison runtime) conservées.

**Verdict** : cycle 05 clôturé pour ce périmètre (backlog validé), cycle 04 ciblé clôturé avec réserves ; **qualification du contrat de delivery INC-02** suivante, et non DELIVERY READY. Aibō décide le passage après précontrôle technique ; R2/R5 hors lot restent ouverts.
