# Arena Five

[Projets SFIA](../README.md) · **Exercice fictif** · SFIA v2.6 · Profil Standard · 26 décembre 2026

Dans cet exercice simulé, Karim gère trois terrains de foot à cinq. Il veut éviter les doubles réservations et laisser son collègue travailler en autonomie. Arena Five est le nom affiché retenu par le pilote. Les anciens documents « Arena 5 » désignent ce même exercice fictif ; le chemin GitHub `projects/arena-5/` reste inchangé.

## Dossier de travail

1. [Entretiens métier](01-cadrage/entretiens.md) — synthèse des échanges avec Karim et des précisions ultérieures.
2. [Cadrage validé et processus actuel](01-cadrage/cadrage.md) — objectifs, périmètres, contraintes et exclusions.
3. [Conception fonctionnelle v0.2](02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md) — modèle, parcours, habilitations, paiements, notifications et 37 cas de recette.
4. [Architecture fonctionnelle clôturée avec réserves](03-architecture-fonctionnelle/README.md)
5. [UX/UI — UX-01 V1.3 validée (navigation) · UX-02 V1.1 validée · V1.2-b5 proposée · UX-03 V0.1 proposée](04-ux-ui/README.md) — cycle 04 ouvert, planning Figma [clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-1600) et [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-2770).
6. [Décisions et réserves](decisions.md) — statut des arbitrages et reprise du travail.

## Point de reprise

Instructions de mentorat V1.2-b2 : texte de révision validé et déclaré intégré par Aibō le 26 décembre 2026 (V1.2, selon la convention de versionnement ; configuration non inspectée directement). GitHub est le référentiel documentaire unique pour les exercices ; un dossier distinct `projects/<nom-du-projet>/` sur une branche dédiée autorisée pour tout futur projet. L'autorisation actuelle d'écriture reste limitée à Arena 5. Aucune modification de la méthode officielle.

Convention de versionnement DEX-01 validée, applicable aux commits publiés sur GitHub : v0.x pour les premiers jets, v1.0 à la première validation, incrément mineur ou majeur selon la portée ; chaque jet est historisé par son commit. Voir [décisions et réserves](decisions.md).

Le pilote a validé le cadrage et le modèle à sept objets. La consultation globale du journal est ouverte en lecture seule au personnel. Cycle 03 clôturé avec réserves (DAF-07). Planning partagé et carte globale validés (DAF-03). Cartographie des échanges V3 validée (DAF-05, V9 de discussion), V2 locale remplacée. R2 précisée : règlement intégral à l'accueil sous 10 minutes, à confirmer avec Karim. AF-01 V1.0 validée (DAF-06) ; critère CA-37 ajouté. Clôture du cycle 03 validée par le pilote ; cycle 04 UX/UI ouvert sur le socle commun : UX-01 V1.2 validée par Aibō pour le planning de gestion en clair et sombre, encadré d'horaire inclus. UX-02 V1.0 validée par Aibō pour le panneau de création depuis un créneau libre ou Nouvelle réservation, en clair et sombre ; UX-02 V1.1 validée pour la recherche et l’identification du client (fiche existante, absence ou numéro partagé), en clair et sombre. Mode de création du compte : inscription autonome par le client (option A validée par Aibō), fiche de réservation gérée par le personnel ; rattachement sécurisé §6 inchangé. UX-01 V1.3 validée sur la navigation : flèches jour, sélecteur de date/mois/année et raccourci Revenir à aujourd’hui uniquement dans le calendrier, grille journalière conservée. UX-02 V1.2-b5 proposée : compatibilité du bandeau temporaire aligné à droite avec cette navigation (cinq secondes proposées), conflit inchangé. Retour favorable du pilote sur l'agencement V1.2-b3, sans validation complète de la confirmation. Le pilote a autorisé la progression vers UX-03 V0.1 : consultation d'une réservation existante depuis le créneau réservé, panneau latéral, client et état de paiement, accès modification/annulation/encaissement. Revoir ce premier jet avant de dérouler une action. Confirmation complète, durée du bandeau, conflit et harmonisation générale restent à confirmer ; autorisation de progression ≠ validation globale. Cycle UX/UI non validé. R2 et R5 restent à présenter à Karim. Les cas de recette sont rédigés. Aucune application n’a été testée.

Les deux premiers documents reconstituent les entretiens simulés. La spécification reprend le fichier source v0.2, y compris les critères CA-15 à CA-17. Les échanges pédagogiques et les hypothèses économiques du plan d’affaires ne valent pas engagements envers Karim.

## Référentiel documentaire — à partir du 25 décembre 2026

La branche `docs/arena-5` du dépôt `mcleland147/sfia-workspace` est la source de vérité de cet exercice, dans `projects/arena-5/`. La publication a été autorisée par le GO du pilote confirmant l'autorisation de Morris pour ce dossier public. Cette dérogation est propre à Arena 5 : ce dossier n'est pas un projet réel ni une évolution de SFIA Studio ou de la méthode officielle.

Chaque jet utile est publié avant arbitrage, dans un commit distinct et sur un chemin stable ; le journal distingue BROUILLON, PROPOSÉ, VALIDÉ, ÉCARTÉ et REMPLACÉ, avec auteur et portée des décisions. Les 13 commits documentaires antérieurs ont été rejoués dans leur ordre d'origine, avec leur SHA local et leur date source dans le message de chaque commit. Voir les [décisions et la correspondance des commits](decisions.md#publication-sur-github). Le rattrapage du 26 décembre 2026 reprend les douze jets et validations supplémentaires issus de l'ancien dépôt local, dont la correspondance est disponible dans le [journal de décisions](decisions.md#référentiel-github-rétabli--26-décembre-2026--validé-périmètre-documentaire). DEX-02 réaffirme GitHub comme référentiel unique de l’exercice. La copie de travail locale d'Arena 5, ses packs temporaires et son ancien export ont été supprimés sur demande du pilote le 26 décembre 2026 ; l'historique Git local n'a pas été réécrit. Aucun repli local si GitHub est indisponible.

Périmètre d'écriture : uniquement `projects/arena-5/` sur `docs/arena-5`. Lire la méthode SFIA sur `main` sans la modifier. Aucun autre projet, aucune publication Notion/CMP, aucun code, aucune PR ni fusion dans `main` sans GO Morris distinct. Karim, son centre et les scénarios métier sont fictifs ; ne pas déposer d'informations personnelles ou confidentielles dans ce dépôt public.
