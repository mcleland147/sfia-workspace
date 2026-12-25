# Décisions et réserves

[Retour au projet](README.md) · Revue du 25 décembre 2026

## Décisions acquises

| Origine | Décision | Vérification prévue |
|---|---|---|
| Karim | Départs à l’heure pleine, une ou deux heures, tarif calculé heure par heure | CA-02 à CA-04 |
| Karim | Selon l’option retenue, acompte unique de 20 € et délai initial de 30 minutes | CA-03 à CA-05 |
| Pilote | Maintenir la réservation initiale jusqu’au règlement du nouvel acompte | CA-06 |
| Pilote | Annulation imputable au centre, remboursement et proposition d’autres créneaux | CA-09 et CA-14 |
| Karim | Délégation des opérations courantes, motifs obligatoires, paramètres commerciaux réservés au gérant | CA-10 et CA-13 |
| Pilote · R1 levée | Historique global accessible au gérant et au collaborateur en lecture seule. Aucun accès global client. | CA-15 à CA-17 |
| Pilote | Rappels à 48 h et 12 h, entre 8 h et 21 h. Hors plage, avancer au dernier 21 h précédent. Préférences e-mail, SMS ou les deux | CA-12 et CA-24 à CA-26. Voir aussi CA-35. |
| Pilote | Recherche par numéro et réutilisation de la fiche vérifiée. Réservation téléphonique sans compte et SMS automatiques. | CA-27 à CA-29 |
| Pilote · R4 | Option B de rapprochement validée. Rattacher le compte après vérification, avec contrôle du personnel en cas de doute. | CA-30 et CA-31 |
| Pilote · R4 | Identifiant permanent. Changement de numéro par réauthentification et SMS avec compte, ou contrôle manuel tracé sans compte. Aucun rattachement en cas de doute. | CA-32 à CA-34 |
| Pilote · R2 partielle | Acompte à distance — 30 min dès 30 min restantes, 10 min de 10 à moins de 30 min, accueil uniquement sous 10 min avec encaissement sur place et confirmation immédiate si disponible. Proposition à soumettre à Karim. | CA-18 à CA-20 |

## Passage au cycle 03 — 25 décembre 2026

R3 et R4 levées pour la conception. Les confirmations courantes des inscrits passent par e-mail et les annulations du centre par e-mail et SMS. Le compte est exigé en autonomie uniquement. Le rapprochement vérifie le téléphone et une référence antérieure. Le personnel traite les situations ambiguës.

## Cycle 03 · Accès au planning

- DAF-01 — Regrouper planning et réservations dans un seul domaine pour préserver la simplicité du MVP.
- DAF-02 — Dans l’offre B, le client peut réserver et gérer ses réservations. Le gérant et le collaborateur utilisent le planning complet depuis la gestion, sans accès à l’espace client. Paramétrage commercial réservé au gérant.
- DAF-03 — Le pilote valide la [vue fonctionnelle globale](03-architecture-fonctionnelle/README.md) en ouverture du document. Les quatre rubriques client et cinq rubriques de gestion sont détaillées dans le tableau associé. AF-01 reste en revue.

## Journal · 25 décembre 2026 — Cycle 03 · Architecte fonctionnel

### Cartographie des échanges V1 — PROPOSÉE

- **Question :** comment les trois domaines partagent-ils les informations sans dupliquer les règles ni confondre les responsabilités ?
- **Antériorité :** dernière carte globale VALIDÉE par le pilote (DAF-03, commit `104ed5b`) ; dernier jet de cartographie V1, proposé avant arbitrage. Les versions antérieures sont conservées dans Git, sans renumérotation rétroactive.
- **Sources :** architecture fonctionnelle existante et [conception v0.2](02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md), notamment CA-01, CA-03, CA-05, CA-07, CA-14, CA-21 à CA-23 et CA-30 à CA-34 ; routage SFIA §6.3, principes d'ingénierie, modèle de domaine, méta-modèle, Decision Engine et Knowledge Layer, tous consultés sur le main officiel `9d714b9728afd8a0b5097a42622f162cb8a2211f` en lecture seule.
- **Options :** règles réparties entre écrans et canaux (risque d'incohérence et de doublons) ; domaines fonctionnels communs avec responsabilités explicites (réutilisation des règles, effort borné de conception). Séparation supplémentaire en applications/services distincts : non justifiée à ce stade, risque de surcoût. Aucun choix de réalisation technique.
- **Recommandation ChatGPT :** trois domaines communs au sein d'une application, avec confirmation pilotée par Planning et réservations et résultat constaté par Gestion des paiements. Informations clients distinctes des contrôles d'accès transversaux.
- **Impacts :** carte de navigation inchangée, offre A/B inchangée, critères de recette et règles déjà définis conservés. Une distinction plus claire entre réservataire et auteur d'une action, paiement constaté et réservation confirmée. Pas de preuve runtime.
- **Arbitrage :** à obtenir d'Aibō ; aucun nouveau GO Karim, aucune évolution de doctrine. R2, R5 et AF-01 restent ouverts.
- **Suite :** revoir les frontières fonctionnelles, puis traiter AF-01 et vérifier la possibilité de clore le cycle. Verdict actuel : INCOMPLETE.

## À décider ou à confirmer

- **R2 — Paiements.** Confirmer les délais avec Karim. Le pilote a retenu une seule modification en attente par réservation et le remboursement automatique des versements effectués après expiration, sans réactivation. Voir CA-21 à CA-23.
- **R5 — Offre.** Comparer les coûts initiaux et récurrents des scénarios, isoler les acomptes et faire arbitrer Karim.

La [spécification v0.2](02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md) détaille les cas de recette. Le [découpage fonctionnel](03-architecture-fonctionnelle/README.md) est en revue. Aucune décision technique ni réalisation engagée.
