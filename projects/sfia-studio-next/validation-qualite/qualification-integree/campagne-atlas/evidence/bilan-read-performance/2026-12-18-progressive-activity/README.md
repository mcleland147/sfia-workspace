# Identification du tour pour le suivi d'activité

Date des mesures : 18/12/2026.

Le suivi LIVE et la reprise de session lisaient le même objet. La reprise reconstitue les effets et les restrictions. Le navigateur n'a besoin que de l'identifiant durable, et il abandonne la requête au bout de 4 secondes.

## Ce qui est démontré

Sur la RECETTE servie par `0621858d8dc3be0a564690850b7d1a7a7ad47285`, les journaux d'observation du 18/12 montrent :

- Tour Atlas `op_495e4dba-fd6e-40fd-99f3-8784202ae0ea`, 30 lectures `d3.turn.durable_lookup` réussies. Écart entre complétions : minimum 3,80 s, médiane 4,74 s, maximum 11,46 s.
- Réservation `2026-12-18T12:02:54.268Z`. Premier événement d'activité `2026-12-18T12:03:13.457Z`. Clôture de l'objectif `2026-12-18T12:04:36.651Z`. Tour complet `2026-12-18T12:05:00.689Z`.
- Tours AtelierFlux `op_8ad1dd3d-df52-4fd3-9239-e6a06f95f5d9` et `op_d480ea1a-4073-48d3-9d90-3f57a29de8b4` : l'identité passe de absente à trouvée dans le cycle de 800 ms.

AtelierFlux n'a aucun bilan canonique. Atlas en a quatre, avec quatre connaissances dérivées rattachées à des tentatives qui déclarent un dépôt.

## Ce qui n'est pas une mesure GitHub

Une copie PostgreSQL de la RECETTE a servi à chronométrer les phases sans réseau. Le jeton d'accès copié était expiré. L'exercer aurait renouvelé le jeton et invalidé celui de la RECETTE. Le script a donc refusé tout appel dont l'hôte contient `github` avant l'envoi. Dans ces conditions, la lecture complète du tour Atlas dure 46 ms et l'identité SQL dure moins de 1 ms. Ce chiffre n'explique pas les 4,74 s observées sur le serveur réel. Il montre que le coût résiduel n'est pas la requête d'identité.

## Correctif

`view=identity` appelle `lookupTurnIdentityByClientKey`. La reprise sans ce paramètre reste la lecture complète. Les tests PostgreSQL vérifient l'isolation, l'absence de champs métier, l'absence de mutation et la présence d'un événement d'activité avant le retour du fournisseur simulé.

Le navigateur authentifié n'a pas fourni une preuve d'affichage du chronomètre avant la réponse finale. Le scénario Playwright a été retiré du lot parce que l'interception de la réponse bloquait le serveur de test. La preuve retenue est le service réel et les journaux RECETTE.

ATLAS-020 et ATLAS-021 restent ouverts. RECETTE n'est pas relivrée par ce cycle.
