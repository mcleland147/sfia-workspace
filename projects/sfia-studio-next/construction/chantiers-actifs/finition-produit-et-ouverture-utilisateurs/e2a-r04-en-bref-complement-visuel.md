# SFIA Studio Next — E2A-R04 : finition du panneau En bref

Date : 29/12/2026 — Europe/Paris. Complément de conception validé dans son principe par Morris après recette ciblée du candidat `976271503ebe72782d4284fc87ba8d078db22606`. Illustrations et correspondances de pictogrammes proposées par ChatGPT pour l'implémentation sous mandat ; non as-built, non réceptionnées. Ce complément précise et remplace, pour **ce seul panneau**, l'exigence précédente d'afficher l'orientation dans le panneau En bref du [dossier d'architecture](dossier-architecture.md) §6 / §6.10. L'orientation demeure intégralement disponible dans Trajectoire. Aucune modification du modèle d'autorité, aucun Figma, aucune refonte.

## Référence visuelle

![Rendu cible nominal : cycle actif, sans cycle avec suite, sans cycle ni suite](illustrations/e2a-en-bref-cible.svg)

Les données Atlas (Architecture fonctionnelle, Actif, Cadrage) illustrent le résultat utilisateur observé ; ne jamais les coder en dur. Les deux autres états sont illustratifs. Les lignes Repères sont uniquement des exemples de positionnement : leur contenu, comportement et pictogrammes validés ne changent pas.

- Identité projet : titre et badge d'état réel sur la même ligne lorsque la place le permet ; état « Projet actif » en vert selon la grammaire existante ; titre long accessible, pas de chevauchement.
- Carte : « Cycle en cours », puis pictogramme de type + intitulé en casse française (majuscule initiale, acronymes conservés) + badge d'état métier réel sur la même ligne lorsque possible. Ne pas colorer en vert un état non actif. Pas de hauteur artificielle.
- Séparation légère puis, si un successeur est effectivement connu : « Suite envisagée » sur une ligne secondaire, pictogramme du type et libellé sur la ligne suivante, accent violet (pas seulement du gras). 
- Supprimer uniquement du panneau le paragraphe Trajectoire retenue/envisagée et son dépliage « Lire l'orientation complète ». Ne supprimer ni orientation ni donnée métier, ni vue Trajectoire. La présence d'un cycle actif ne prouve pas qu'une trajectoire est retenue.
- « Voir la trajectoire » : lien violet de même style que dans Projet, sans aplat, sans soulignement permanent, flèche diagonale haut-droite, focus clavier visible ; navigation interne vers Trajectoire du même projet.
- Sans cycle : « Aucun cycle ouvert » une fois, pas de badge fictif ; si une première étape future est identifiable, la présenter sous « Suite envisagée » ; sinon omettre la section et garder le lien. Si cycle actif sans successeur, omettre aussi la section. Pas de faux titre ou état, pas d'inférence cognitive, pas de nouvelle requête Nora.
- Le visuel fixe la hiérarchie, pas des dimensions pixel impératives ni un contrat responsive. Réutiliser tokens, composants, densité et couleurs du produit existant. Les ajustements locaux de disposition nominale ne rouvrent ni shell, ni zoom, ni responsive, ni défilement.

## Référentiel des pictogrammes

![Correspondance des 15 types réels de cycle et pictogrammes](illustrations/e2a-pictogrammes-cycles.svg)

Source des clés : `web/src/domains/pilotage/cycle-type-labels.ts` (candidat 97627150, blob f5d8b36f57e48d5ca0c7956c4f9529a7eb97a38b). Réutiliser `cycleTypeSentenceLabel`. Style unique : tracé 24 × 24, fill none, stroke currentColor 1.75, extrémités et jonctions arrondies, 16–18 px visuels. Le SVG est une planche de référence, non une image à intégrer entière dans l'UI. Réutiliser les primitives SVG ci-dessous/planche dans un composant iconographique commun, décoration aria-hidden lorsque libellé visible. Fallback neutre et libellé honnête pour type futur inconnu ; aucune valeur enum inventée.

| Clé | Libellé | Métaphore |
| --- | --- | --- |
| `CADRAGE` | Cadrage | Cible |
| `CONCEPTION_FONCTIONNELLE` | Conception fonctionnelle | Fenêtre structurée |
| `ARCHITECTURE_FONCTIONNELLE` | Architecture fonctionnelle | Arborescence |
| `UX_UI` | Conception UX | Interface |
| `BACKLOG` | Backlog | Liste à puces |
| `ARCHITECTURE_TECHNIQUE` | Architecture technique | Serveurs |
| `INTEGRATION_DEVOPS` | Intégration DevOps | Boucle d'intégration |
| `DELIVERY` | Delivery | Colis |
| `QA_VALIDATION` | Validation qualité | Checklist |
| `SECURITE` | Sécurité | Bouclier |
| `DEPLOIEMENT_RELEASE` | Déploiement release | Flèche de déploiement |
| `OBSERVABILITE` | Observabilité | Œil |
| `PR_READINESS` | Préparation PR | Branche et contrôle |
| `POST_MERGE` | Post-merge | Convergence de branches |
| `CAPITALISATION` | Capitalisation | Livre ouvert |

## Contrat de projection et acceptation

Le code candidat `page.tsx` utilisait `forecast.find(step => step.cycleType !== cycle.cycleType)`, susceptible de présenter une étape antérieure comme prochaine. La vue `ProjectOverview.tsx` contient déjà une logique plus proche du besoin. Factoriser une projection pure partagée, sans créer une nouvelle autorité, sans modifier données ou contrats API :
- privilégier la trajectoire retenue lorsqu'elle existe ; sinon la proposée ; fallback qualification initiale uniquement selon le contrat existant, sans écraser un forecast retenu vide explicite ni inventer d'étape ;
- identifier la position effective du cycle courant avec son identité/ordre si disponible ; suivre strictement les étapes postérieures. En cas de types répétés, ne pas déduire une position ambiguë par le seul type. Si forecast ne contient pas le cycle, n'afficher une étape que si la sémantique du forecast prouve qu'il est exclusivement futur ; sinon aucune suite. Sans cycle, premier futur réellement identifiable ; fin de trajectoire/absence de données : aucune suite. Cohérence Travail/Projet sur les mêmes données.
- non-régression des consultations récentes, titres complets, recherche des décisions, filtres, cartes Projet, Portefeuille, rail, bibliothèque, parcours E1.
- recette nominale DEV puis RECETTE du même candidat ; captures ciblées cycle actif/sans cycle/sans suite et lien ; tests déterministes projection (cycle médian, position ambiguë, priorité, absence, fin), mapping exhaustif des 15 types, états et navigation ; CI canonique.
- E2A-R01/R02/R03/R05/R06 : retours Morris favorables du 29/12 (recette ciblée) ; ne pas rouvrir. R04 reste à réceptionner. Zoom, défilements et responsive restent explicitement hors périmètre, campagne ultérieure. E2-A non accepté ; E2-B non démarré ; ML5/R5 ouverts ; aucun merge, release, STABLE ou adoption.
