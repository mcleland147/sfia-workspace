# SFIA Studio Next — Conception de la consolidation et de l'harmonisation du référentiel documentaire

| Champ | Valeur |
|---|---|
| Date | 2 décembre 2026 |
| Version | v1.0 — orientation et trajectoire validées en contenu par Morris |
| Statut | DOCUMENTED / VALIDATED CONTENT BY MORRIS / CANDIDATE NOT MERGED |
| Nature | Contrat de conception et de préparation du macro-lot documentaire ; pas une nouvelle doctrine SEF |
| Périmètre | SFIA Studio Next uniquement, ML1–ML5 et convergences ; avant qualification intégrée |
| Autorités | Morris décide ; ChatGPT conçoit, analyse et revoit ; Cursor exécute les opérations techniques autorisées |
| Mandat de publication | GO Morris du 02/12 : création de ce seul document sur branche documentaire existante ; aucun déplacement, suppression, modification d'un autre document, code, PR, merge ou déclenchement CI |
| Base documentaire | docs/next-openai-studio-convergence-20261126 @ 82f244356535333be5d9aa44c0d0d3013e02594b |
| Main observé | 997897fd7cf914771e7d08e8030dc7123fab7d25 |
| Produit observé | d265611b19508401df2f53b9808bb6dc04ba4c82 |
| Handoff CI observé | 1ac64ab2174d2591387f7a64d7b31ac9e5e0a820 |
| Local | NON OBSERVÉ ; travaux CI locaux non publiés, à préserver |
| Produit | R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / NOT ADOPTED |

## 1. Intention et résultat attendu

Transformer le patrimoine documentaire accumulé depuis R0 en référentiel de connaissance, de construction, de qualification et d'exploitation de Studio Next tel qu'il existe aujourd'hui. Le lecteur doit pouvoir comprendre la vision, les exigences, le fonctionnement, l'architecture et les limites sans reconstruire la succession des chantiers et conversations.

Trois objectifs : intégrité structurelle (arborescence, nomenclature, navigation), intégrité documentaire (propriétaires canoniques, compléments, redondances, conservation), intégrité sémantique (cohérence code, exigences, décisions, preuves). Pas de réduction artificielle à deux ou trois monolithes ; pas de réécriture générale pour le seul plaisir de normaliser. Un document = une responsabilité utile, une information maintenue = un propriétaire canonique. Les autres documents référencent ce propriétaire.

Le présent chantier est un macro-lot cohérent. Il précède la publication et la première CI distante du candidat d'intégration. La CI Greenfield est un chantier distinct ; son travail local déjà engagé reste protégé et sera revu puis complété. La consolidation n'autorise ni publication de la CI ni intégration Git.

## 2. Références et état initial

Références : [SEF v0.2](../governance/SEF.md) (SEF-09, SEF-15, §10), [convention de nommage validée](../governance/product-naming-conventions.md), [Roadmap](../governance/roadmap.md), [ENV-01](../governance/environnements-recette-et-promotions.md), [versioning](../governance/product-versioning.md), [vision fondatrice](../cadrage/vision-cible/README.md), [dossier de préparation de qualification](dossier-preparation-qualification-integree.md), [conception ML5](convergence-realisation-gouvernee-et-resultats.md), [suivi ML5](suivi-realisation-gouvernee-et-resultats-ml5.md). Main et branches candidates ne sont pas interchangeables. Les sources Git et preuves priment ; un document candidat n'est pas une décision adoptée.

Inventaire initial réalisé le 02/12 sur les arbres Git complets, fichiers Markdown et texte hors web/ :

| Ref | Nombre de chemins |
|---|---:|
| main | 194 |
| produit | 276 |
| documentaire | 225 |
| Union des chemins candidats | 295 |

206 chemins communs, 70 propres à produit, 19 propres à documentaire. 25 contenus communs divergents, dont 14 modifiés de part et d'autre par rapport à main. Ce sont des comptes de chemins, non de documents uniques sémantiquement. Les 226 autres blobs côté produit et 154 côté documentaire (CSV, PNG, JSON, scripts de preuves et autres formats) sont hors du premier décompte textuel mais inclus dans l'inventaire à réaliser. Les documents utiles sous web/ et les consommateurs externes de chemins doivent également être recensés.

Constats : README racine encore R3 NOT STARTED / NON IMPLÉMENTÉ ; Roadmap main au 22/11, candidate au 27/11 ; index construction incomplet ; 38 fichiers texte directement sous construction/ côté produit, 33 côté documentaire ; noms hétérogènes, dossiers historiques de convergence multiples, absence d'index dans plusieurs familles. Cas particulier : deux chemins presque identiques du registre ML5 (avec/sans « de » avant developpement), trois contenus distincts entre branches. Ce cas requiert une réconciliation de fond, non le choix arbitraire d'un blob. Les constats de structure ne prouvent pas que chaque fichier soit obsolète ou orphelin.

Les 14 divergences bilatérales touchent notamment conducteur cognitif, qualification des écarts, préparation cognitive, cahier recette intégré, contrat d'acceptation, cadrage/contrats/clôture convergence OpenAI–Studio, as-built E07, delivery-history, as-built Cursor, manifeste cutover et registre de couverture. Les variations unilatérales doivent également être préservées. Inventaire exhaustif et analyse de contenu restent à faire ; ne pas présenter cette première passe comme un audit intégral.

RECETTE technique acceptée avec réserves le 02/12 : d265611b, build 3KM1bdarpCjcauDCvnEMD, :3200, PG :5434 schéma 031, activation LIVE/REAL partielle, utilisateur non qualifié. DEV source identique, runtime arrêté selon dernier rapport. [Handoff cutover](https://github.com/mcleland147/sfia-workspace/blob/49bf7b240cba6dcdf7c413b99f071510273ec3af/sfia-review-handoff/latest-chatgpt-review.md). C4-R01/R04, réserves L1/L2 et qualifications non soldées.

## 3. Arborescence cible validée

Morris valide les familles racines existantes et l'ajout d'exploitation/ et archives/. L'organisation détaillée des sous-dossiers sera déterminée lors de la phase de structuration à partir de l'inventaire, avant déplacement effectif. Pas de sous-dossier sans responsabilité réelle.

```text
projects/sfia-studio-next/
  README.md
  CHANGELOG.md
  governance/
  cadrage/
  conception-fonctionnelle/
  cki/
  ux-ui/
  architecture-technique/
  construction/
  validation-qualite/
  exploitation/
  archives/
  web/
```

| Famille | Responsabilité | Contenu attendu |
|---|---|---|
| governance/ | Règles, autorités, décisions | SEF, roadmap, politiques, décisions originales |
| cadrage/ | Pourquoi et pour qui | Vision, objectifs, périmètre, schémas fondateurs |
| conception-fonctionnelle/ | Ce que doit faire le produit | Responsabilités, règles, contrats, scénarios, états |
| cki/ | Guidance méthodologique | CKI, relations et références applicables |
| ux-ui/ | Interactions du Pilote | Parcours, contrats visuels, conventions et références Figma |
| architecture-technique/ | Comment fonctionne le produit | Services, interfaces, données, frontières, invariants, ADR selon propriétaire |
| construction/ | Ce qui a été construit | As-built, livraisons, registre de construction et historique des changements |
| validation-qualite/ | Comment vérifier le produit | Contrats de qualification, couverture, CI, anomalies, recettes, preuves |
| exploitation/ | Comment faire fonctionner le produit | Environnements, configuration non secrète, procédures, manifestes, sauvegarde/rollback |
| archives/ | Patrimoine non courant | Travaux historiques, documents supersédés ou études conservées avec provenance |
| web/ | Application et exécution des contrôles | Code, tests, scripts, configurations techniques |

README et CHANGELOG sont des exceptions légitimes à la racine. Aucun fichier orphelin au sens de document sans propriétaire, sans rattachement ou placé au mauvais niveau. Un fichier directement sous un dossier est acceptable s'il relève réellement de ce dossier (index, référence transversale) ; ne pas créer un sous-dossier uniquement pour éviter un fichier. Les actifs techniques et binaires ne sont pas forcés à porter un README individuel : index au niveau documentaire utile, rattachement explicite. Les chemins canoniques de gouvernance et les références du routage SFIA restent protégés ; conserver leur compatibilité et ne pas déplacer un propriétaire consommé sans qualification d'impact et GO adapté.

## 4. Nommage et navigation

Minuscules, kebab-case, vocabulaire français cohérent pour le corpus documentaire courant, noms par responsabilité durable ; conserver les termes techniques canoniques (README, CHANGELOG, noms de code/API, Figma, CI, as-built si convention retenue). Décisions : date + objet ; preuves et rapports : identité de delivery/campagne et date selon besoin de traçabilité. Les IDs ML/E/C restent des références historiques ou de traçabilité, pas la nomenclature permanente par défaut. Ne pas renommer un identifiant normatif, un chemin technique ou un actif externe par simple harmonisation.

Chaque dossier documentaire significatif dispose d'un index utile : rôle, documents courants, historiques et liens vers propriétaires. Pas d'index décoratif, pas de duplication du contenu. Navigation depuis README racine jusqu'aux sources pertinentes. Actualiser les liens Markdown, ancres, renvois dans index, CSV/JSON/manifeste, références Figma et consommateurs de chemins, en distinguant liens immuables par SHA (qui doivent rester historiques) et liens courants. Ne pas modifier les octets d'une preuve binaire lors d'un déplacement. Pas de liens cassés introduits ni d'exception non justifiée.

Exemples illustratifs, non liste de déplacements approuvée : conduite-cognitive.md, intelligence-documentaire.md, realisation-gouvernee.md, registre-couverture.md. Un dossier peut contenir plusieurs documents distincts si leurs responsabilités le justifient.

## 5. Séquence de travail validée par Morris

Le chantier est séquencé en étapes pour sécuriser les opérations ; ce ne sont pas des micro-lots autonomes. La structure est fixée avant la réconciliation sémantique.

### Étape 1 — Inventaire

Inventorier l'union réelle des sources des branches et leur base commune, les documents et actifs associés (y compris les fichiers hors Markdown). Pour chaque chemin : ref/blob, type, rôle apparent, propriétaire présumé, statut, emplacement actuel, liens entrants/sortants, dépendances techniques, doublons et divergence. Distinguer preuves immuables, documents normatifs, contrats, index, compléments, études et documents de travail. Qualifier les limites de lecture. Construire une table de correspondance des chemins et des divergences ; aucun arbitrage de contenu à partir du seul nom. Vérifier également l'état local du travail CI non publié afin de ne pas l'écraser.

Sortie : inventaire exhaustif et réconciliable, anomalies de structure identifiées, proposition de sous-dossiers et mapping de déplacement ; pas de mutation du corpus.

### Étape 2 — Réorganisation et restructuration physique

Sur candidat documentaire isolé, créer les sous-dossiers cohérents dans les familles validées, déplacer les fichiers dans leur bon dossier et normaliser les noms selon le mapping. Préserver les deux variantes d'un fichier divergent lorsque nécessaire, avec provenance, jusqu'à la phase sémantique ; aucune résolution de conflit par « ours/theirs » automatique. Ne pas écraser un contenu ou résoudre une contradiction de fond à ce stade. Réécrire uniquement les références nécessaires à la navigation et à la traçabilité des déplacements ; préserver les références historiques par SHA. Les différences de contenu doivent rester récupérables à leurs refs sources.

Contrôler le bilan d'inventaire avant/après, conservation des fichiers/blobs/preuves, absence d'orphelins, collisions, liens et index, impacts des références externes. Produire le mapping source → cible et exceptions explicites. Gate structure : arborescence et hiérarchie sécurisées avant analyse de contenu. Aucun changement de code, CI ou environnement. La structure cible détaillée et les actions Git effectives sont soumises au mandat adapté.

### Étape 3 — Analyse sémantique de chaque document

Lire le contenu intégral de chaque document textuel pertinent et les sources associées, pas seulement les titres. Examiner sa responsabilité réelle, son statut/autorité, ses exigences, son actualité, les décisions qu'il porte, les compléments et divergences, les preuves et les consommateurs. Évaluer les actifs non textuels selon leur nature et provenance. Ne pas inventer la lecture des PNG, preuves locales ou documents absents.

Qualifier chaque document (regroupement possible pour preuves homogènes) : CONSERVER, ACTUALISER, CONSOLIDER, RECLASSER, HISTORISER, RETIRER DOUBLON après reprise démontrée et GO, ou ARBITRAGE REQUIS. Identifier pour chaque complément la ou les sections canoniques à enrichir. Décision originale, contrat validé, fait as-built, preuve, hypothèse et réserve restent distincts.

Sortie : plan de consolidation exhaustif, conflits et statuts qualifiés, références sources, cartographie propriétaire → compléments → cible, sans perte d'information.

### Étape 4 — Réconciliation, consolidation et synchronisation

Fusionner les compléments pertinents dans leurs propriétaires canoniques, actualiser les états courants, maintenir des documents séparés lorsqu'ils répondent à des responsabilités distinctes. Réconcilier les deux branches et les 25 divergences recensées, y compris les 14 bilatérales, ainsi que toute évolution constatée depuis. Rattacher les éléments nouveaux du dispositif CI après sa revue et selon son emplacement définitif.

Confronter les contenus au produit actuel : vision/contrats validés, code/API/services, schéma PostgreSQL/Drizzle/migrations, UX et preuves Figma, configurations et manifestes, décisions, tests et réserves. Un écart code/attendu est KNOWN GAP : ne pas réécrire une exigence pour légitimer une anomalie. Préserver les IDs RG/PF/CKI/CA/T/Q et liens de preuve ; ne pas créer un registre concurrent. Réconcilier notamment le registre de couverture ML5 et la Roadmap, consigner le cutover RECETTE accepté et l'état de la CI sans inventer des PASS.

Conserver l'histoire et les décisions originales : Git peut suffire pour les anciens états intégralement repris si l'index fournit la référence immuable ; archives/ pour le patrimoine qui doit rester consultable hors référentiel courant. Ne pas dupliquer systématiquement les versions. Pas de suppression non autorisée ; toute sortie de fichier actif doit être justifiée par sa destination, couverture du contenu et provenance. Pas de modification normative implicite.

Sortie : référentiel courant harmonisé et synchronisé, historiques accessibles, réserves assignées, index à jour et preuves de réconciliation.

### Étape 5 — Contrôle final et préparation de l'intégration

Vérifier la navigation, liens, nomenclature, inventaire, doublons, cohérence des statuts, contrats et architecture, intégrité des preuves, absence de perte d'information et périmètre Git. Revue indépendante ChatGPT, arbitrages Morris si nécessaires. Préparer les contrôles documentaires automatisables pour la nouvelle CI (sans la publier ni la déclencher par ce mandat). Candidat documentaire complet prêt pour réconciliation avec code/CI sous GO distinct. Préserver RECETTE figée.

## 6. Principes de consolidation sémantique

Un document permanent n'est pas un journal de toutes les étapes de conception. Exemple Nora : comportements dans conception-fonctionnelle ; conducteur, contexte, allocation, outils et frontières dans architecture-technique ; FinOps et observabilité selon responsabilités ; as-built dans construction ; oracles/anomalies dans validation-qualite ; manifestes dans exploitation ; études et états supersédés dans archives ou refs historiques. Les arbitrages originaux restent gouvernance. Pas de document monolithique ni de duplication de contrat.

| Type de traitement | Condition |
|---|---|
| Conserver | Responsabilité propre, contenu pertinent, bon emplacement |
| Actualiser | Propriétaire courant avec données ou statuts périmés |
| Consolider | Complément à intégrer dans son propriétaire, avec sources et statut |
| Reclasser | Document pertinent mais mauvais emplacement |
| Historiser | Étude, ancien état, preuve ou étape non normative courante |
| Retirer doublon | Contenu repris sans perte, provenance et destination vérifiées, GO approprié |

Les historiques datés ne doivent pas être « actualisés » comme si leurs preuves s'appliquaient au SHA courant. Les décisions validées ne sont pas réécrites rétroactivement. Les réserves demeurent ouvertes tant que leurs conditions de sortie ne sont pas prouvées. Les contrats et statuts sont requalifiés uniquement à leur niveau réel.

## 7. Intégrité et contrôles documentaires

Automatisables dans la nouvelle CI : liens internes et fichiers référencés, nomenclature et arborescence, index et rattachements, doublons exacts, références non résolues, intégrité des preuves déplacées, périmètre de changements. Exceptions motivées pour actifs techniques, archives et références historiques immuables. Pas de seuil arbitraire de nombre de fichiers, de taille ou de couverture.

Revue humaine : cohérence sémantique, exactitude des décisions/statuts, complétude des contrats, adéquation au code, absence de perte de sens ou de preuve. Les contrôles automatisés ne prétendent pas démontrer ces qualités à eux seuls.

La nouvelle CI doit prendre en compte les modifications documentaires pertinentes sans exécuter inutilement des tests produit lourds ; une modification du gate, des contrôles ou de leurs dépendances ne doit jamais être classée hors périmètre. Ce point relève du chantier CI et de sa revue, pas d'une modification de workflow par ce document.

## 8. Conditions de sortie et responsabilités

- Toutes les sources des deux branches sont inventoriées et réconciliées.
- Chaque document courant possède une responsabilité et un propriétaire clairs.
- Arborescence, sous-dossiers et nomenclature harmonisés ; aucun orphelin non justifié.
- Compléments pertinents intégrés à leurs propriétaires ; pas de contenu concurrent non qualifié.
- Spécifications, architecture, as-built et exploitation synchronisés au niveau de preuve disponible.
- Liens et index vérifiés ; preuve binaire intacte ; mapping des déplacements exploitable.
- Documents redondants traités sans perte ; décisions et preuves historiques accessibles.
- Contradictions code/contrat identifiées ; réserves conservées avec propriétaire.
- Roadmap et README reflètent le checkpoint réel, sans promotion ni clôture anticipée.
- Revue indépendante favorable et gate Morris pour les actions qui le requièrent.

ChatGPT porte la conception documentaire, la qualification sémantique et la revue. Cursor est pertinent pour l'inventaire technique exhaustif, la restructuration, la mise à jour des références, les vérifications reproductibles et les opérations sous contrat SFIA v2.6. D0/D1 pour contributions documentaires proportionnées, D2 pour décisions/normes, D3 pour opérations techniques/suppressions/chemins protégés ; appliquer SEF §10. Chaque étape doit préserver l'état local CI non committé, les branches, les preuves et les environnements. Aucun merge automatique entre branches ni suppression, PR, push projet, changement de gouvernance ou CI distante sans GO adapté.

Risques principaux : perte de variante, fusion normative implicite, liens cassés, altération des preuves, écrasement du travail local CI, multiplication de documents sans propriétaire, confusion historique/courant. Mitigations : inventaire par ref/blob, mapping et réconciliation explicites, vérification avant/après, préservation de l'original à ref immuable, contrôles et revue.

## 9. Trajectoire avant qualification

1. RECETTE mise à disposition technique acceptée avec réserves (acquis).
2. Consolidation documentaire globale : inventaire → structure → contenu → réconciliation → contrôle.
3. Compléter/revoir la construction et qualification locale CI Greenfield déjà engagée ; intégrer les contrôles documentaires cohérents.
4. Préparer le candidat d'intégration global : produit, documentation et CI, avec prospective merge et contrôle des divergences.
5. Publication, PR, première CI distante et merge sous gates distincts Morris.
6. Alignement final des environnements si nécessaire, selon ENV-01.
7. Qualification intégrée du produit ; stratégie et réception distinctes.

Pas de lancement automatique de R6, C5, promotion STABLE ni ADOPTED. La mise au propre documentaire et la CI ne constituent pas une réception métier. Le rapport CI reçu le 02/12 est à examiner séparément : nouvelle CI construite localement, couverture partielle déclarée, remote NOT RUN ; ne pas anticiper son acceptation dans ce contrat.

## 10. Portée de la validation du 02/12

Morris valide explicitement la trajectoire, les principes d'harmonisation, l'arborescence de premier niveau avec exploitation/ et archives/, la séquence inventaire → restructuration physique → analyse de contenu → réconciliation, ainsi que la création et publication du présent document. Les sous-dossiers exacts, les décisions fichier par fichier, les opérations de déplacement/suppression, les modifications normatives et les gates d'intégration ne sont pas autorisés par anticipation. Le choix du chemin de ce document dans construction/ est provisoire et sera réévalué lors de la restructuration.

Aucun travail de déplacement ou de réconciliation n'a encore été exécuté. Le prochain résultat attendu est l'inventaire exhaustif, avec mapping candidat et conservation des deux corpus. Ce document porte l'orientation validée, non un nouveau verdict de qualification ou de maturité.
