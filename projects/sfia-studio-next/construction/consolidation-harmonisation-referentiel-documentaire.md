# SFIA Studio Next — Conception de la consolidation et de l'harmonisation du référentiel documentaire

| Champ | Valeur |
|---|---|
| Date | 2 décembre 2026 |
| Version | v1.3 — industrialisation de l'étape 3 validée le 02/12 |
| Statut | DOCUMENTED / VALIDATED CONTENT BY MORRIS (orientation et gates documentaires) / CANDIDATE NOT MERGED |
| Nature | Contrat de conception et de préparation du macro-lot documentaire ; pas une nouvelle doctrine SEF |
| Périmètre | SFIA Studio Next uniquement, ML1–ML5 et convergences ; avant qualification intégrée |
| Autorités | Morris décide ; ChatGPT conçoit, analyse et revoit ; Cursor exécute les opérations techniques autorisées |
| Mandat de publication | GO Morris du 02/12 : création v1.0 puis actualisations v1.1 à v1.3 de ce document sur branche documentaire existante ; v1.3 formalise l'organisation analytique approuvée. Aucun déplacement, suppression, modification de source produit, code, PR, merge ou déclenchement volontaire CI. Le registre d'analyse reste sous son mandat D1 distinct. |
| Base documentaire | docs/next-openai-studio-convergence-20261126 @ d885b97e17f40b3aef63f3e93af4c7aac608de43 (base v1.2 ; base v1.1 : a01d1c8cf47af43f00672c3204eb9c4a6ee2275c ; base v1.0 : 82f244356535333be5d9aa44c0d0d3013e02594b) |
| Main observé | 997897fd7cf914771e7d08e8030dc7123fab7d25 |
| Produit observé | d265611b19508401df2f53b9808bb6dc04ba4c82 |
| Handoff CI observé | 1ac64ab2174d2591387f7a64d7b31ac9e5e0a820 |
| Handoff documentaire de clôture | 231310e461c1d8331dece5bb9a174cf5b3015b27 |
| Local | NON OBSERVÉ directement par ChatGPT ; candidat documentaire local restructuré rapporté par Cursor, non committé et non publié ; contrôle du worktree CI reporté par décision Morris |
| Checkpoint courant | Étapes 1 et 2 clôturées au périmètre structurel avec réserves ; GO étape 3 analyse sémantique, sans mutation du corpus |
| Produit | R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / NOT ADOPTED |

## 1. Intention et résultat attendu

Transformer le patrimoine documentaire accumulé depuis R0 en référentiel de connaissance, de construction, de qualification et d'exploitation de Studio Next tel qu'il existe aujourd'hui. Le lecteur doit pouvoir comprendre la vision, les exigences, le fonctionnement, l'architecture et les limites sans reconstruire la succession des chantiers et conversations.

Trois objectifs : intégrité structurelle (arborescence, nomenclature, navigation), intégrité documentaire (propriétaires canoniques, compléments, redondances, conservation), intégrité sémantique (cohérence code, exigences, décisions, preuves). Pas de réduction artificielle à deux ou trois monolithes ; pas de réécriture générale pour le seul plaisir de normaliser. Un document = une responsabilité utile, une information maintenue = un propriétaire canonique. Les autres documents référencent ce propriétaire.

Le présent chantier est un macro-lot cohérent. Il précède la publication et la première CI distante du candidat d'intégration. La CI Greenfield est un chantier distinct. Morris décide de reporter la vérification du worktree CI local et son intégration éventuelle au moment approprié : ce contrôle n'est pas un préalable bloquant de l'inventaire documentaire. Aucun accès, changement ou écrasement du travail CI local n'est autorisé par cette décision. La consolidation n'autorise ni publication de la CI ni intégration Git.

## 2. Références et état initial

Références : [SEF v0.2](../governance/SEF.md) (SEF-09, SEF-15, §10), [convention de nommage validée](../governance/product-naming-conventions.md), [Roadmap](../governance/roadmap.md), [ENV-01](../governance/environnements-recette-et-promotions.md), [versioning](../governance/product-versioning.md), [vision fondatrice](../cadrage/vision-cible/README.md), [dossier de préparation de qualification](dossier-preparation-qualification-integree.md), [conception ML5](convergence-realisation-gouvernee-et-resultats.md), [suivi ML5](suivi-realisation-gouvernee-et-resultats-ml5.md). Les sources Git et preuves priment ; un document candidat n'est pas une décision adoptée.

### 2.1 Périmètre révisé — un seul corpus produit

Morris confirme le 02/12 que le socle est la branche produit `sfia/next-ml5-integrated-delivery-20261123@d265611b19508401df2f53b9808bb6dc04ba4c82`. La branche documentaire `docs/next-openai-studio-convergence-20261126@a01d1c8cf47af43f00672c3204eb9c4a6ee2275c` sert uniquement de source de compléments utiles. Main (`997897fd7cf914771e7d08e8030dc7123fab7d25`) reste la destination finale d'une intégration Git gouvernée ; pas d'inventaire indépendant de main, pas de réconciliation générale de branches, pas de force-push. Main est ancêtre du HEAD produit ; `0f1d37c3b055371c84c1f30e9bebe3d0efee41b2` est à 18 commits après main et ancêtre du HEAD produit (compare produit vérifié). La base commune avec la branche documentaire n'est pas confirmée dans le clone local shallow (35 frontières, merge-base code 1 ; frontière `7e59f327` et parent `70ea57534689dd2ea69afd1447b6364575bf95ae` absent localement). Aucune autre base n'est affirmée, aucune réparation de l'historique n'est demandée. Un candidat de travail isolé issu du produit est privilégié pour la restructuration, sans constituer un référentiel concurrent ; création et opérations Git sous mandat distinct.

### 2.2 Checkpoint d'inventaire ChatGPT D0 du 02/12

Arbres Git récursifs complets, non tronqués : produit tree `1e153f3e0d07b4437e1fa74943e1810a6e3fa68a`, documentaire tree `94692dd81985da98e28a6ef4383803e25acc3fa0`. Comptes de chemins et non de documents uniques sémantiquement ; photographie avant la publication v1.1.

| Famille | Produit hors web/ | Corpus produit complété (chemins) |
|---|---:|---:|
| Racine | 2 | 2 |
| governance/ | 22 | 22 |
| cadrage/ | 6 | 6 |
| conception-fonctionnelle/ | 14 | 16 |
| cki/ | 18 | 18 |
| ux-ui/ | 18 | 18 |
| architecture-technique/ | 5 | 6 |
| construction/ | 414 | 431 |
| validation-qualite/ | 3 | 3 |
| Total | 502 | 522 |

Produit : 1 577 fichiers dont 1 075 sous web/. Corpus logique complété : 522 chemins hors web/ dont 294 Markdown, 2 TXT, 99 PNG, 85 JSON, 7 SHA256, 28 PY, 5 SH, 1 JS, 1 CSV (24 293 367 octets, en retenant le blob produit pour les variantes). Sous web/ : 100 fichiers dans web/docs/ dont 37 MD/TXT ; 40 MD/TXT au total dans web/ (dont licence et fixture). Les actifs techniques ne sont pas assimilés automatiquement à des documents à déplacer.

Construction représente 82,5 % du patrimoine hors web/ de la branche produit. Le README racine décrit encore le checkpoint du 02/11 ; Roadmap produit/main au 22/11, version documentaire au 27/11 ; index construction incomplet. Quatre groupes de blobs strictement identiques (neuf chemins, JSON/PNG), aucun doublon textuel exact à des chemins distincts dans le corpus logique de base ; 25 groupes de noms identiques, sans preuve de redondance sémantique. Les deux contrats allocation cognitive/recherche WEB/FinOps dans les familles fonctionnelle et technique ont des responsabilités distinctes. Les deux noms presque identiques du registre ML5 (avec/sans « de » avant developpement) représentent trois blobs entre branches : pas de choix arbitraire, consolidation sémantique vers un registre unique.

### 2.3 Compléments ciblés et variantes

20 chemins textuels absents du produit, à reprendre dans le corpus logique, sans merge global :

| Groupe | Chemins (relatifs à Next) |
|---|---|
| Allocation cognitive / WEB / FinOps (3) | architecture-technique/allocation-cognitive-recherche-web-et-finops.md ; conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md ; construction/allocation-cognitive-adaptative-et-finops.md |
| Continuité (1) | conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md |
| Recettes (7) | construction/recette-metier-ml5-e2e-post-correctif-20261127.md ; construction/recette-metier-ml5-integree-atelierflux-20261128.md ; construction/recette-utilisateur-ml5-assettrack-20261125.md ; construction/recette-utilisateur-ml5-interventiontrack-20261125.md ; construction/recette-utilisateur-ml5-maintiplan-20261127.md ; construction/recette-utilisateur-ml5-pilotage-360-20261124.md ; construction/recette-utilisateur-ml5-roombooking-20261125.md |
| Suivis et convergence (5) | construction/convergence-openai-studio/bilan-integre-20261127.md ; construction/convergence-realisation-gouvernee-et-resultats.md ; construction/suivi-macro-lot-correctif-continuite-fiabilite-ml5.md ; construction/suivi-realisation-gouvernee-et-resultats-ml5.md ; construction/suivi-trajectoire-corrective-post-recette-equipeo.md |
| Couverture et conformité (2) | construction/ml5-registre-couverture-et-revue-de-developpement.md ; construction/ml5-revue-approfondie-conformite-post-c14.md |
| Qualification intégrée (1) | construction/dossier-preparation-qualification-integree.md |
| Consolidation (1) | construction/consolidation-harmonisation-referentiel-documentaire.md |

Les en-têtes et statuts de ces 20 compléments ont été examinés ; ce n'est pas une qualification sémantique exhaustive. 25 chemins communs hors web/ ont des blobs divergents : conducteur cognitif, contrat observabilité, qualification écarts cognition/Cursor (architecture) ; vision produit ; préparation cognitive (fonctionnel) ; README construction, as-built E06 journal/documents, cahier recette intégrée, contrat acceptation cognition/réalisation, quatre documents convergence OpenAI (cadrage, clôture lot 1, contrats fonctionnel/technique), quatre documents convergence UX globale (statut E06, as-built E07, contrat projet/trajectoire E07, registre central revues), delivery-history, as-built E08, as-built Cursor ML5, manifeste cutover, registre couverture ML5 ; Roadmap ; méthodologie contrat Figma-Cursor. Conserver la version produit comme point de départ, référencer les variantes par SHA et intégrer les compléments utiles après qualification. Ne pas importer les divergences code/web de la branche documentaire. Pas de résolution par date, nom ou ours/theirs.

RECETTE technique acceptée avec réserves le 02/12 : d265611b, build 3KM1bdarpCjcauDCvnEMD, :3200, PG :5434 schéma 031, activation LIVE/REAL partielle, utilisateur non qualifié. DEV source identique, runtime arrêté selon dernier rapport. [Handoff cutover](https://github.com/mcleland147/sfia-workspace/blob/49bf7b240cba6dcdf7c413b99f071510273ec3af/sfia-review-handoff/latest-chatgpt-review.md). C4-R01/R04, réserves L1/L2 et qualifications non soldées.

### 2.4 Limites et verdict au checkpoint v1.1 (historique, supersédé par §11)

INVENTAIRE PHYSIQUE COMPLET — CARTOGRAPHIE STRUCTURELLE VALIDÉE EN ORIENTATION PAR MORRIS — ÉTAPE 1 NON CLÔTURÉE. Le mapping par règles couvre les 522 chemins et ne présente aucune collision de destination pour la projection conservatoire testée ; il reste à produire le manifeste individuel durable avec ref/blob/taille/type/rôle/statut présumés, source/cible, variantes, liens et dépendances. Les liens entrants/sortants et consommateurs techniques ne sont contrôlés que sur les sources prioritaires ; les actifs binaires ne sont pas inspectés visuellement en totalité. Ces limites ne sont pas des preuves d'absence d'orphelins ou de liens cassés. Le contrôle du worktree CI local est explicitement différé et sorti des critères immédiats de l'étape 1. Aucun déplacement exécuté.

## 3. Arborescence cible validée

Morris valide les familles racines existantes, l'ajout d'exploitation/ et archives/, puis le 02/12 la proposition détaillée issue de l'inventaire ChatGPT. Cette validation porte sur l'organisation cible et la poursuite de la préparation ; les destinations individuelles, renommages sémantiques et déplacements techniques conditionnels restent à vérifier et à autoriser. Pas de sous-dossier sans responsabilité réelle.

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

### 3.1 Sous-dossiers et organisation détaillée

| Famille | Organisation retenue |
|---|---|
| governance/ | decisions/ et chemins existants SEF, Roadmap, politiques, instructions : protégés |
| cadrage/ | vision-cible/ avec assets/ ; vision-produit.md et cadrages transverses |
| conception-fonctionnelle/ | README.md, documents par capacité, nora/ |
| cki/ | quinze CKI, README, relations, manifeste versionné inchangés |
| ux-ui/ | contrats-visuels/, references-figma/, figma-dictation-refs/ ; méthodologie et parcours transverses |
| architecture-technique/ | nora/, parcours-projet/ ; documents transverses architecture générale, observabilité, allocation et FinOps |
| construction/ | as-built/, chantiers-actifs/, historique-livraisons/, etudes-et-arbitrages/ ; README.md, delivery-history.md, références de delivery et contrat de macro-lot |
| validation-qualite/ | contrats-acceptation/, couverture/, recettes/, qualification-integree/, revues/, preuves/ ; README.md |
| exploitation/ | manifestes/, procedures/ ; README.md |
| archives/ | classement après qualification sémantique, sans historisation anticipée |
| web/ | code, tests, scripts, docs et actifs techniques conservés ; aucune mutation par défaut |

Les sous-dossiers ne sont créés que s'ils ont un contenu utile. La connaissance permanente est organisée par responsabilité ; les rapports et preuves restent traçables par livraison/campagne. Les capacités Nora/cognition, accès/création, connaissance/documents, pilotage/décisions, Git/intégrations, réalisation gouvernée sont des axes de navigation illustratifs, pas une redéfinition des domaines du produit.

### 3.2 Mapping structurel candidat au checkpoint v1.1 (projection historique ; résultat réel §11)

Racine de construction/ (54 chemins, après reprise ciblée) : 4 conservés à la racine ; 13 as-built/ ; 9 validation-qualite/recettes/ ; 1 validation-qualite/contrats-acceptation/ ; 6 exploitation/manifestes/ ; 3 validation-qualite/couverture/ ; 3 validation-qualite/qualification-integree/ ; 1 ux-ui/references-figma/ ; 1 construction/historique-livraisons/ ; 7 construction/etudes-et-arbitrages/ ; 6 construction/chantiers-actifs/. Les trois PV déjà dans validation-qualite/ rejoignent recettes/. Les noms sont préservés pour le mapping conservatoire, sauf décision de renommage contrôlée.

| Dossier source (construction/) | Chemins | Règle de classement |
|---|---:|---|
| convergence-fonctionnelle/ | 12 | 2 construction/as-built, 3 conception-fonctionnelle/nora, 2 architecture-technique/nora, 5 validation-qualite/qualification-integree |
| convergence-openai-studio/ | 41 | 9 construction (6 as-built, 3 chantiers actifs), 2 fonctionnel Nora, 1 architecture Nora, 6 qualification intégrée, 2 exploitation/procedures, 2 UX/contrats-visuels ; 19 sous ml2-qualification conservés en paquet jusqu'au contrôle technique |
| convergence-ux-ui-globale/ | 21 | 3 construction, 5 architecture (Nora/parcours projet), 6 qualité (revues/qualification), 7 UX/contrats-visuels |
| ml1-entree-et-continuite/, ml2-production-et-capitalisation-nora/, ml3-pilotage-et-decisions/, ml4-integration-git/, reconciliation-produit/ | 42 | construction/historique-livraisons/ ; conserver les sous-arbres et la provenance, analyser les contrats encore applicables à l'étape 3 |
| convergence-ux-parcours-pilote-nora/ | 137 | HOLD : 122 g2-source/ vers qualité/preuves/figma, 15 autres vers historique-livraisons, sous condition |
| ensemble-08-git-et-publications/ | 46 | HOLD : paquet historique à conserver groupé, cible historique-livraisons |
| evidence/ | 78 | HOLD : cible validation-qualite/preuves/, intégrité des paquets |

Les 280 chemins des ensembles HOLD (137 + 46 + 78 + 19) restent physiquement inchangés dans le mapping conservatoire. Leurs cibles logiques sont conditionnelles à la vérification des dépendances et des empreintes ; ne pas éclater les paquets ni déplacer un manifeste sans ses consommateurs. Les projections ci-dessous ne sont pas des résultats d'exécution :

| Famille | Corpus initial complété | Mapping conservatoire (HOLD maintenus) | Cible conditionnelle |
|---|---:|---:|---:|
| Racine | 2 | 2 | 2 |
| governance/ | 22 | 22 | 22 |
| cadrage/ | 6 | 6 | 6 |
| conception-fonctionnelle/ | 16 | 21 | 21 |
| cki/ | 18 | 18 | 18 |
| ux-ui/ | 18 | 28 | 28 |
| architecture-technique/ | 6 | 14 | 14 |
| construction/ | 431 | 367 | 148 |
| validation-qualite/ | 3 | 36 | 255 |
| exploitation/ | 0 | 8 | 8 |
| archives/ | 0 | 0 | 0 |
| Total | 522 | 522 | 522 |

Cible conditionnelle : 219 chemins de preuve déplacés de construction vers validation-qualite (122 G2 + 19 qualification OpenAI + 78 evidence), les 61 autres chemins HOLD restent dans la famille construction. Pas d'index nouveaux ni de fusion comptabilisés. Le test d'absence de collision porte sur le mapping conservatoire, pas sur les destinations conditionnelles finales.

### 3.3 Dépendances et exceptions

Chemins de gouvernance et vision explicitement référencés par le routing et le template SFIA v2.6 : conserver. Manifeste CKI et identifiants/empreintes associés : préserver. Workflow Next existant : périmètre projects/sfia-studio-next/** et chemins web/ à préserver ; aucun changement workflow. Paquets G2, preuves Figma/runtime, manifests, scripts, CSV, JSON, SHA256 et web/docs/evidence/ : vérifier les chemins relatifs, consommateurs et intégrité avant toute mutation. Décisions originales et liens Git historiques par SHA : conserver. La recherche exhaustive des consommateurs dans Next et hors Next reste requise ; les seules lectures prioritaires ne prouvent pas l'absence d'autres dépendances. Le manifeste unique devra distinguer KEEP / MOVE / HOLD / VARIANT, et joindre les sources des 20 compléments et des 25 variantes sans créer un registre concurrent.

## 4. Nommage et navigation

Minuscules, kebab-case, vocabulaire français cohérent pour le corpus documentaire courant, noms par responsabilité durable ; conserver les termes techniques canoniques (README, CHANGELOG, noms de code/API, Figma, CI, as-built si convention retenue). Décisions : date + objet ; preuves et rapports : identité de delivery/campagne et date selon besoin de traçabilité. Les IDs ML/E/C restent des références historiques ou de traçabilité, pas la nomenclature permanente par défaut. Ne pas renommer un identifiant normatif, un chemin technique ou un actif externe par simple harmonisation.

Chaque dossier documentaire significatif dispose d'un index utile : rôle, documents courants, historiques et liens vers propriétaires. Pas d'index décoratif, pas de duplication du contenu. Navigation depuis README racine jusqu'aux sources pertinentes. Actualiser les liens Markdown, ancres, renvois dans index, CSV/JSON/manifeste, références Figma et consommateurs de chemins, en distinguant liens immuables par SHA (qui doivent rester historiques) et liens courants. Ne pas modifier les octets d'une preuve binaire lors d'un déplacement. Pas de liens cassés introduits ni d'exception non justifiée.

Exemples illustratifs, non liste de déplacements approuvée : conduite-cognitive.md, intelligence-documentaire.md, realisation-gouvernee.md, registre-couverture-produit.md, architecture-generale.md (cadrage-r4.md), depots-git-et-conduite-nora.md (contrat fonctionnel candidat). Ne pas effacer l'identité historique d'un as-built, ni un statut candidat ; les renommages définitifs suivent la qualification de responsabilité. Un dossier peut contenir plusieurs documents distincts si leurs responsabilités le justifient.

## 5. Séquence de travail validée par Morris

Le chantier est séquencé en étapes pour sécuriser les opérations ; ce ne sont pas des micro-lots autonomes. La structure est fixée avant la réconciliation sémantique.

### Étape 1 — Inventaire (ChatGPT D0)

**État courant v1.2 : TERMINÉE.** Manifeste individuel produit et vérifié ; contrôles techniques complétés pendant l'étape 2 (voir §11). Le texte qui suit décrit le contrat et le checkpoint initial.

Inventorier le corpus produit unique, les compléments ciblés et les variantes documentaires utiles de la branche documentaire, sans inventaire autonome de main. Pour chaque chemin : ref/blob, taille, type, rôle apparent, propriétaire présumé, statut, emplacement actuel, liens entrants/sortants, dépendances techniques, doublons et divergence. Distinguer preuves immuables, documents normatifs, contrats, index, compléments, études et documents de travail. Qualifier les limites de lecture ; aucun arbitrage de contenu à partir du seul nom. Le contrôle du worktree CI est reporté au moment de l'intégration éventuelle du chantier CI, conformément à l'arbitrage Morris du 02/12.

Sortie : manifeste unique, inventaire réconciliable, anomalies de structure, proposition de sous-dossiers et mapping individuel ; pas de mutation du corpus. État au 02/12 : inventaire physique complet, structure détaillée approuvée en orientation, mapping par règles établi ; manifeste individuel et contrôles exhaustifs de liens/consommateurs à terminer avant déplacement. Pas de cycle Cursor dédié à l'inventaire exploratoire ; ChatGPT termine le travail D0 accessible et les contrôles techniques non réalisables à distance sont intégrés au preflight de la restructuration Cursor, avec STOP avant toute mutation si incomplets.

### Étape 2 — Réorganisation et restructuration physique

**État courant v1.2 : CLOSE — RESTRUCTURATION PHYSIQUE ACCEPTÉE AVEC RÉSERVES DOCUMENTÉES.** Voir bilan et preuves §11.

Sur candidat documentaire isolé, créer les sous-dossiers cohérents dans les familles validées, déplacer les fichiers dans leur bon dossier et normaliser les noms selon le mapping. Préserver les deux variantes d'un fichier divergent lorsque nécessaire, avec provenance, jusqu'à la phase sémantique ; aucune résolution de conflit par « ours/theirs » automatique. Ne pas écraser un contenu ou résoudre une contradiction de fond à ce stade. Réécrire uniquement les références nécessaires à la navigation et à la traçabilité des déplacements ; préserver les références historiques par SHA. Les différences de contenu doivent rester récupérables à leurs refs sources.

Contrôler le bilan d'inventaire avant/après, conservation des fichiers/blobs/preuves, absence d'orphelins, collisions, liens et index, impacts des références externes. Produire le mapping source → cible et exceptions explicites. Gate structure : arborescence et hiérarchie sécurisées avant analyse de contenu. Aucun changement de code, CI ou environnement. La structure cible détaillée est validée en orientation ; les contrôles du manifeste et les actions Git effectives restent soumis au mandat adapté. Les 280 chemins HOLD ne bougent pas sans qualification d'impact. Aucun accès au worktree CI en cours n'est demandé pour ce lot : utiliser un espace de travail isolé vérifié.

### Étape 3 — Analyse sémantique de chaque document

**État courant v1.3 : ANALYSE SÉMANTIQUE IN PROGRESS — 79/522 premières dispositions capitalisées ; 443 à instruire.** Organisation validée par Morris le 02/12 : délégation industrialisée de la lecture et des rapprochements restants à Cursor, sous contrat unique SFIA v2.6, puis revue critique et plan intégré par ChatGPT (voir §12, qui prime sur le mode opératoire historique §11.6). Le GO n'autorise ni fusion de contenus, ni suppression, ni modification du corpus, ni publication projet.

Lire le contenu intégral de chaque document textuel pertinent et les sources associées, pas seulement les titres. Examiner sa responsabilité réelle, son statut/autorité, ses exigences, son actualité, les décisions qu'il porte, les compléments et divergences, les preuves et les consommateurs. Évaluer les actifs non textuels selon leur nature et provenance. Ne pas inventer la lecture des PNG, preuves locales ou documents absents.

Qualifier chaque document (regroupement possible pour preuves homogènes) : CONSERVER, ACTUALISER, CONSOLIDER, RECLASSER, HISTORISER, RETIRER DOUBLON après reprise démontrée et GO, ou ARBITRAGE REQUIS. Identifier pour chaque complément la ou les sections canoniques à enrichir. Décision originale, contrat validé, fait as-built, preuve, hypothèse et réserve restent distincts.

Sortie : plan de consolidation exhaustif, conflits et statuts qualifiés, références sources, cartographie propriétaire → compléments → cible, sans perte d'information.

### Étape 4 — Réconciliation, consolidation et synchronisation

Fusionner les compléments pertinents dans leurs propriétaires canoniques, actualiser les états courants, maintenir des documents séparés lorsqu'ils répondent à des responsabilités distinctes. Traiter les 25 variantes documentaires recensées et les compléments ciblés, ainsi que toute évolution constatée depuis, au niveau de leurs propriétaires canoniques et non par réconciliation générale de branches. Rattacher les éléments nouveaux du dispositif CI après sa revue, si nécessaire, au moment approprié et selon son emplacement définitif.

Confronter les contenus au produit actuel : vision/contrats validés, code/API/services, schéma PostgreSQL/Drizzle/migrations, UX et preuves Figma, configurations et manifestes, décisions, tests et réserves. Un écart code/attendu est KNOWN GAP : ne pas réécrire une exigence pour légitimer une anomalie. Préserver les IDs RG/PF/CKI/CA/T/Q et liens de preuve ; ne pas créer un registre concurrent. Réconcilier notamment le registre de couverture ML5 et la Roadmap, consigner le cutover RECETTE accepté ; qualifier la CI uniquement sur preuves disponibles, sans rendre sa vérification locale bloquante pour la consolidation ni inventer des PASS.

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

- Le corpus produit et ses compléments ciblés sont inventoriés et consolidés ; les variantes utiles sont traitées avec provenance, sans audit indépendant de main ni merge global de la branche documentaire.
- Chaque document courant possède une responsabilité et un propriétaire clairs.
- Arborescence, sous-dossiers et nomenclature harmonisés ; aucun orphelin non justifié.
- Compléments pertinents intégrés à leurs propriétaires ; pas de contenu concurrent non qualifié.
- Spécifications, architecture, as-built et exploitation synchronisés au niveau de preuve disponible.
- Liens et index vérifiés ; preuve binaire intacte ; mapping des déplacements exploitable.
- Documents redondants traités sans perte ; décisions et preuves historiques accessibles.
- Contradictions code/contrat identifiées ; réserves conservées avec propriétaire.
- Roadmap et README reflètent le checkpoint réel, sans promotion ni clôture anticipée.
- Revue indépendante favorable et gate Morris pour les actions qui le requièrent.

ChatGPT porte l'étape 1 en D0, la conception documentaire, la qualification sémantique et la revue. Cursor exécute la restructuration, le preflight technique complémentaire, la mise à jour des références et les contrôles reproductibles sous contrat SFIA v2.6. Étape 2 terminée après delivery et régularisation des preuves ; étape 3 pilotée par ChatGPT, puis étapes 4–5 à organiser en lots cohérents selon les risques et les gates réels ; pas de cycle Cursor d'inventaire autonome. D0/D1 pour contributions documentaires proportionnées, D2 pour décisions/normes, D3 pour opérations techniques/suppressions/chemins protégés ; appliquer SEF §10. Chaque étape doit préserver les branches, les preuves et les environnements. La vérification du worktree CI local est reportée ; le chantier documentaire n'intervient pas dessus. Les éventuels conflits d'intégration CI seront examinés lors de l'intégration globale. Aucun merge automatique entre branches ni suppression, PR, push projet, changement de gouvernance ou CI distante sans GO adapté.

Risques principaux : perte de variante, fusion normative implicite, liens cassés, altération des preuves, écrasement du travail local CI, multiplication de documents sans propriétaire, confusion historique/courant. Mitigations : inventaire par ref/blob, mapping et réconciliation explicites, vérification avant/après, préservation de l'original à ref immuable, contrôles et revue.

## 9. Trajectoire avant qualification

1. RECETTE mise à disposition technique acceptée avec réserves (acquis).
2. Consolidation documentaire globale : inventaire → structure → contenu → réconciliation → contrôle.
3. Poursuivre/revoir séparément la CI Greenfield déjà engagée ; communiquer les chemins documentaires et contrôles cibles ; vérifier et intégrer le travail CI local en temps utile si nécessaire, sans bloquer la consolidation.
4. Préparer le candidat d'intégration global : produit, documentation et CI, avec prospective merge et contrôle des divergences.
5. Publication, PR, première CI distante et merge sous gates distincts Morris.
6. Alignement final des environnements si nécessaire, selon ENV-01.
7. Qualification intégrée du produit ; stratégie et réception distinctes.

Pas de lancement automatique de R6, C5, promotion STABLE ni ADOPTED. La mise au propre documentaire et la CI ne constituent pas une réception métier. Le rapport CI reçu le 02/12 est à examiner séparément : nouvelle CI construite localement, couverture partielle déclarée, remote NOT RUN ; ne pas anticiper son acceptation dans ce contrat.

## 10. Portée de la validation initiale du 02/12 (historique v1.0–v1.1)

Historique v1.0 : Morris valide la trajectoire, les principes d'harmonisation, l'arborescence de premier niveau avec exploitation/ et archives/, la séquence inventaire → restructuration physique → analyse de contenu → réconciliation → contrôle final, ainsi que la création et publication du document (ref immuable `a01d1c8cf47af43f00672c3204eb9c4a6ee2275c`).

Actualisation v1.1 : Morris valide le périmètre produit unique, la récupération ciblée des compléments documentaires, l'étape 1 directement dans ChatGPT, la proposition détaillée d'arborescence et la poursuite de la préparation. Il donne GO pour actualiser ce seul document directement sur Git ; il décide de reporter la vérification du worktree CI et son merge éventuel au moment approprié. Aucune intervention sur la CI locale ou distante n'est nécessaire pour l'étape 1.

La structure et les règles de classement sont validées en orientation ; les destinations individuelles, les renommages sémantiques, le déplacement des paquets techniques, les suppressions, les modifications normatives et les opérations Git de restructuration ou d'intégration restent soumis aux contrôles et mandats adaptés. Aucun déplacement, import effectif, fusion de contenu, PR, merge ou promotion n'a été exécuté. Le prochain résultat attendu est le manifeste individuel et le contrôle des dépendances avant toute mutation ; puis la restructuration sous contrat SFIA v2.6, sans cycle autonome d'inventaire Cursor. Ce document porte l'orientation validée, non un nouveau verdict de qualification ou de maturité.

## 11. Checkpoint courant — 02/12/2026, clôture structurelle et reprise sémantique (v1.2)

Cette section prime sur les projections et états historiques v1.0/v1.1. Elle capitalise les travaux déjà exécutés, les décisions et le prochain résultat attendu ; elle ne constitue ni une nouvelle doctrine ni une promotion produit.

### 11.1 Décisions et gates

- Corpus produit unique ; 20 compléments récupérés par blob depuis la branche documentaire source figée à `d885b97e`, 25 variantes conservées par provenance. Pas de merge général de la branche documentaire, ni de réconciliation indépendante de main.
- Étape 1 : manifeste individuel v1.1 de 522 actifs, contrôlé par ChatGPT et Cursor ; étape terminée. SHA-256 du JSON `a0dbaf2034feebcb3431779a63ca5b6edd590e5cf000ee33a4e142a3dacecd8f` ; empreinte canonique SHA-256 `daf600f716d17f0c61ca13ce9396c66ae342d94c391c93830d20660af48654f9`, FNV-1a `157d93cb`.
- Étape 2 : GO initial, GO borné sur les URL de Roadmap/décisions et 50 déplacements différés, puis GO de régularisation des preuves sans mutation. Revue indépendante favorable : READY FOR MORRIS STRUCTURAL CLOSURE. Morris confirme le passage à l'étape suivante et demande la capitalisation Git et la reprise dans un nouveau chat le 02/12. CLOSE ÉTAPE 2 — RESTRUCTURATION PHYSIQUE ACCEPTÉE AVEC RÉSERVES DOCUMENTÉES ; GO ÉTAPE 3 — ANALYSE SÉMANTIQUE.
- Le GO étape 3 est analytique : aucune fusion, suppression, historisation physique, réécriture normative, mutation produit ou publication projet n'est implicitement autorisée. Les étapes 4 et 5 restent à engager sous leurs gates.
- Mandat v1.2 : actualiser sur Git le présent fichier uniquement, à son chemin distant existant sur la branche documentaire ; aucune intervention sur la branche produit, main, le worktree local ou CI ; aucun autre fichier, PR, merge ou déclenchement volontaire CI.

### 11.2 Git Truth et preuves immuables

| Référence | SHA / état |
|---|---|
| main | `997897fd7cf914771e7d08e8030dc7123fab7d25` |
| Candidat produit | `sfia/next-ml5-integrated-delivery-20261123@d265611b19508401df2f53b9808bb6dc04ba4c82` |
| Source documentaire du manifeste (figée, ne pas rebaseliner) | `docs/next-openai-studio-convergence-20261126@d885b97e17f40b3aef63f3e93af4c7aac608de43` |
| Branche de travail locale | `docs/next-documentary-consolidation-20261202` (non publiée, sans commit projet) |
| Worktree local rapporté | `/Users/morris/Projects/sfia-wt-next-docs-20261202`, HEAD d265611b, index vide, D270/M25/??291 |
| Tree web/ | `d962f889d8c24a5df30264f94345d75241edc832`, 1 075 fichiers, porcelain web vide rapporté |
| Snapshot final des 522 actifs | SHA-256 `21207efd156b1d63cf0847962f2ea32a61842634e33ecd68aea4e066e48f13b6`, identique avant/après régularisation selon Cursor |
| Passe initiale | [Handoff 87f4dc9b](https://github.com/mcleland147/sfia-workspace/blob/87f4dc9be3dedfa52f23ab566b5300039c9f6584/sfia-review-handoff/latest-chatgpt-review.md), blob `fa6b86ca0fd6574fcbfcb01f2d834eb1fae95742` |
| Finalisation / mapping final 522 | [Handoff 03aa1ca8](https://github.com/mcleland147/sfia-workspace/blob/03aa1ca85fdd8631233738edc87f0b34a428d948/sfia-review-handoff/latest-chatgpt-review.md), blob `8cd8c18faf6d26b5760860fa6efefc4d0aad7429` |
| Régularisation / diffs cumulés | [Handoff 231310e4](https://github.com/mcleland147/sfia-workspace/blob/231310e461c1d8331dece5bb9a174cf5b3015b27/sfia-review-handoff/latest-chatgpt-review.md), blob `b3bc9dbd9dbc9bb355e48e5e09a6f783d6dfbc64` |

Les trois publications mono-fichier ont été vérifiées par ChatGPT. Le handoff de régularisation est un descendant du handoff de finalisation et contient 108 diffs cumulés complets (encodage de contexte et blancs finaux décrit dans le pack). Les 522 entrées, les 414 déclarées identiques et les 108 réécrites concordent avec le mapping final. Cursor rapporte 522/522 empreintes et 108/108 reconstructions exactes. ChatGPT a contrôlé la structure des 108 diffs et reconstruit indépendamment 12/12 fichiers par Git et recalcul SHA-1 Git blob, dont 10/10 précédemment manquants, la Roadmap et le document de conception. Pas de prétention à une reconstruction indépendante de l'ensemble des 108 ou à une observation directe du worktree.

### 11.3 Résultat structurel constaté

| Population | Résultat |
|---|---:|
| Actifs hors web/ | 522 = 502 produit + 20 compléments |
| KEEP du manifeste | 92 |
| MOVE | 150/150 (133 produit + 17 imports directs à destination) |
| HOLD déplacés | 137 (122 G2 + 15 UX parents) |
| HOLD conservés | 143 |
| Changements de chemin | 287 |
| Variantes accessibles | 25/25 |
| Blobs identiques / réécrits | 414 / 108 |
| Collision de destination | 0 |
| Liens cassés rapportés | 20 initialement, 1 résiduel, aucun nouveau |

Répartition réelle : construction/ 245, validation-qualite/ 158, ux-ui/ 28, governance/ 22, conception-fonctionnelle/ 21, cki/ 18, architecture-technique/ 14, exploitation/ 8, cadrage/ 6, racine 2. archives/ vide et non créée artificiellement. Les projections du §3.2 ne sont plus l'état réel.

Les neuf documents de gouvernance (Roadmap + huit décisions) ont reçu 70 corrections de destinations (49 + 21), toutes vérifiées par ChatGPT contre le mapping ; libellés, ancres, texte normatif, statuts et références historiques immuables conservés au périmètre contrôlé. Les comptes 34/35/42 lignes selon Git/diff -u/difflib décrivent les mêmes 70 URL. G2 VERIFY PASS rapporté avant/après et rejoué ; RAW INTEGRITY PASS, 20 PNG, Nora v2 129 nœuds, 77/77. Aucune nouvelle inspection visuelle des PNG revendiquée. Aucun changement de code, tests, CI ou environnement rapporté.

### 11.4 Réserves acceptées et sorties

| Réserve | Disposition |
|---|---|
| R1 — ascendance | Non bloquante ; clone shallow, filiation documentaire non concluante, correction factuelle effectuée dans le candidat et reprise dans la présente version ; pas de réparation Git |
| R2 — UUID | Non bloquante ; `28376cd8-26ca-4d04-95ec-34395679e40f` dans le registre couverture ML5, cible Inventory A01-I11 à désigner, pas d'URL inventée |
| R3 — complétude des preuves | SOLDÉE au périmètre de la revue indépendante ; 108 diffs présents, 108 reconstructions rapportées et 12 vérifiées indépendamment |
| Publisher 141 | Non bloquant ; commits FF et relecture distante vérifiés, ne pas republier ni corriger le script sans mandat |
| 143 actifs techniques | Exception structurelle acceptée : maintien des paquets, pas de réouverture de la restructuration pour perfection physique |

Paquets maintenus : Ensemble 08 (46, tests e2e web), evidence (78, tests de qualification et scripts captures), qualification ML2 OpenAI (19, scripts oracles/corpus). Les chemins et consommateurs détaillés figurent dans le handoff 03aa1ca8. Critère d'exit : intervention technique justifiée, mandat distinct, déplacement et mise à jour des consommateurs dans un même lot avec contrôles d'intégrité et non-régression. Pas d'exigence de déplacement pour clôturer l'étape 2.

### 11.5 Continuité entre Git distant et candidat local — point essentiel

Le présent document v1.2 est capitalisé au chemin distant d'origine `construction/consolidation-harmonisation-referentiel-documentaire.md`. Il ne modifie PAS le candidat local restructuré, dont le même document se trouve à `construction/chantiers-actifs/consolidation-harmonisation-referentiel-documentaire.md`, blob final vérifié `cbc8983b97e3250deb568f1f5fa80334cfaccb6d` (v1.1 avec liens mécaniques et correction factuelle). Le snapshot et les 522 empreintes restent ceux du candidat local avant cette publication v1.2 ; le manifeste reste figé sur les deux SHA sources, y compris d885b97e, et ne doit pas être recalculé sur le nouveau HEAD documentaire. Le nouveau HEAD sert de checkpoint de pilotage uniquement, pas de nouvelle baseline produit.

Lors d'un prochain mandat local adapté, reporter le delta de capitalisation v1.2 dans le document local déjà déplacé, en conservant ses liens adaptés et sa provenance ; vérifier le diff et les empreintes, actualiser la trace sans écraser le travail précédent ni recopier le document distant par-dessus la version locale. Pas de second document concurrent. L'étape 3 peut s'appuyer sur cette capitalisation distante sans imposer cette mutation préalablement.

### 11.6 Étape 3 — contrat de reprise analytique

ChatGPT pilote la qualification sémantique D0, Cursor fournit au besoin extraction/lecture locale et contrôles reproductibles. Ne pas relancer l'inventaire, la restructuration ou la CI. Le nouveau chat commence par le Next Pre-check Git : refs distantes, SEF, Roadmaps produit et documentaire, décisions pertinentes, nommage, vision et sources applicables, code et preuves Next pour chaque fonctionnement examiné. Le candidat réel est local ; les corps sources de 414 actifs sont récupérables par ref/blob, les 108 autres par source + diff cumulé du handoff 231310e4, et les 25 variantes par ref documentaire figée. Si les sources ne peuvent être lues intégralement, qualifier la couverture et recourir à Cursor sous template v2.6, sans inventer leur contenu. Les 100 actifs web/docs et les autres consommateurs techniques sont pris en compte lorsqu'ils portent de la connaissance ou une preuve ; aucune modification web/ n'est autorisée. Le contrôle CI local demeure différé.

Résultat attendu : plan unique de consolidation exhaustif et argumenté. Pour chaque document textuel pertinent (regroupement motivé pour preuves homogènes), identifier chemin final, source(s) et statut/autorité, responsabilité réelle, contenu pérenne, historique, doublons/compléments/contradictions, exigences/IDs/preuves à conserver, propriétaire canonique cible et sections à enrichir, décision de traitement (CONSERVER / ACTUALISER / CONSOLIDER / RECLASSER / HISTORISER / RETIRER DOUBLON après reprise démontrée et GO / ARBITRAGE REQUIS), dépendances, risques et critères d'acceptation. Distinguer strictement vision, décisions, spécifications, as-built, code observé, comportement prouvé, réserves et candidats. Les documents binaires et techniques ne sont pas analysés comme du texte ; préserver leurs octets et leurs consommateurs. Aucun seuil artificiel de réduction. Un concept = un propriétaire canonique, sans monolithe ni perte de connaissance.

Priorités proposées de lecture, à adapter aux sources : (1) gouvernance, vision, cadre et contrats transverses ; (2) capacités fonctionnelles, Nora/cognition, connaissance/documents, décision, Git et réalisation ; (3) architecture et UX correspondantes, allocation/FinOps/observabilité ; (4) construction/as-built et qualification, registre ML5 (trois versions), recettes et exploitation ; (5) analyse des historiques, preuves, index et variantes restant à qualifier. Traiter ces axes comme un seul plan intégré, pas comme une succession de micro-cycles.

L'étape 3 ne modifie pas les documents et ne tranche pas les contradictions normatives. Toute contradiction entre code et contrat reste KNOWN GAP jusqu'à preuve/arbitrage. Présenter à Morris le plan consolidé, les ambiguïtés et les décisions strictement nécessaires avant étape 4. Étape 4 : actualiser, consolider, reclasser/historiser et retirer uniquement selon mandat ; étape 5 : vérifier intégrité, cohérence, navigation, preuves et readiness documentaire. Puis convergence produit/documentation/CI et gates Git séparés ; la qualification intégrée R6 n'est pas ouverte.

Statuts produit inchangés : R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / LIVRAISON 1 NOT ACCEPTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.


## 12. Checkpoint courant — industrialisation de l'analyse sémantique (v1.3, 02/12/2026)

**Autorité : orientation et organisation de travail validées par Morris le 02/12 (« ok go » après proposition de déléguer les 443 actifs restants à Cursor et de conserver la revue transverse ChatGPT).** Cette section précise le mode opératoire de l'étape 3 ; elle prime sur §11.6 pour la répartition des travaux, sans changer l'objectif, les règles de fond, le manifeste ou les gates. Aucun changement de SEF, de doctrine, d'architecture produit ni de critères de preuve. SEF-05/08/09 et §4.5 : proportionnalité, parallélisme borné, intégrateur et sortie commune.

### 12.1. Acquis et périmètre figé

[Registre unique d'analyse sémantique v0.6](https://github.com/mcleland147/sfia-workspace/blob/fe6979a45f0b668d9e0a1fced592d75f81d44604/projects/sfia-studio-next/construction/analyse-semantique-referentiel-documentaire.md), blob 56f40077e70507803eea5987351791edd3a53d24. Premières dispositions A 30/30, B 39/39, C 10/42 ; 79/522 (15,13 %) au total. Il ne s'agit pas d'une qualification finale ; réserves de lecture, arbitrages et preuve comportementale demeurent. C 32, D 166, E 245 restant à instruire (443/522) selon l'affectation de travail, à réconcilier par identités de chemin/blob du mapping final, sans double compte. Les 79 ne sont pas à relire systématiquement ; les recouper lorsqu'une dépendance ou contradiction le justifie. Préserver leurs dispositions et proposer les corrections motivées séparément.

Refs gelées : produit d265611b19508401df2f53b9808bb6dc04ba4c82 ; doc d885b97e17f40b3aef63f3e93af4c7aac608de43 ; manifeste 522 et mapping 03aa1ca8, diffs 231310e4 et snapshot §11.2. Main 997897fd7cf914771e7d08e8030dc7123fab7d25. Le nouveau HEAD de pilotage n'est pas une nouvelle source d'inventaire. Les 25 variantes et compléments utiles, la décision du 23/11 retrouvée à b411e327 et les références techniques hors 522 restent des dépendances, pas des entrées supplémentaires fictives. Local NON OBSERVÉ directement ; préserver worktree et état rapportés §11.2. Ne pas relancer inventaire, restructuration, CI ni tests produit. Delta v1.3 et registre v0.6 à raccorder au candidat local lors du mandat de consolidation approprié ; ne pas modifier la copie locale à cette étape.

### 12.2. Analyse proportionnée et travail en parallèle

- 3A : acquis ChatGPT déjà capitalisés (79 premières dispositions), conservés et révisables si preuve nouvelle.
- 3B : un seul cycle Cursor d'audit documentaire, qualifié en cycle 9 QA/validation — Standard, DOC, avec routage Audit projet §6.8, Review Pack Full et handoff required / publish-in-cycle. Qualification de cycle choisie par ChatGPT (audit qualité, sans modification de produit ni test runtime) ; aucune nouvelle méthodologie SFIA. Sous-travaux read-only organisés par familles C/D/E et responsabilités durables ; paralléliser uniquement si l'environnement le permet, sources/identités communes et intégrateur Cursor unique, sans mutation ni écriture concurrente de la matrice finale. Sinon traitement par lots internes dans le même cycle. Pas de sous-cycle, PR, branche projet ni micro-gate par famille.
- 3C : ChatGPT relit le handoff par SHA, vérifie la couverture 522, le rapprochement des 79 et 443, les 25 variantes, les réserves et un contrôle ciblé des conclusions sur les sources primaires ; instruit les contradictions transverses et établit le plan unique pour Morris. Pas de seconde lecture systématique de tous les textes, pas de simple validation au ressenti.

Trois niveaux : (1) approfondi : lecture intégrale des décisions/contrats/specifications/architecture et sources déterminantes ; (2) regroupé : lecture des textes pertinents par famille chronologique/capacité, tous les apports propres identifiés, comparaison des versions et des réserves, sans se limiter aux titres ou aux résumés ; (3) automatisé : identité, empreinte, format, provenance, dépendances, références et classification des preuves homogènes, scripts, JSON techniques et PNG ; escalade en lecture sémantique de tout JSON/script ou binaire portant une exigence, une preuve unique ou un consommateur critique. Doublons stricts prouvés par contenu ; similarité/nom/regex seuls ne prouvent pas redondance sémantique. Lire intégralement les textes pertinents même regroupés ; si non accessibles ou tronqués, déclarer lacune et impact, ne pas qualifier par défaut. Ne pas re-auditer tout le runtime : s'appuyer sur code statique ciblé et preuves existantes, conserver les niveaux exacts et KNOWN GAP. Aucun objectif chiffré de réduction, aucune clôture implicite.

### 12.3. Restitution unique et critères de sortie

Review Pack Full mono-cycle, fichier local temporaire canonique, publication handoff L3 mono-fichier sur branche dédiée et vérification distante ; pas de nouveau fichier projet. Dans ce pack : matrice compacte exploitable de 522 lignes (79 reprise par référence exacte, 443 nouvelles dispositions avec identité, nature, autorité, profondeur, traitement, propriétaire/section cible, référence au détail par famille, réserve/dépendance si applicable) ; analyses détaillées par familles avec reprises source→destination→section et informations uniques, IDs/règles et références précises ; registre des 25 variantes (y compris dispositions antérieures) et divergences, preuves/consommateurs, contradictions, risques/exit et décisions strictement nécessaires ; plan intégré candidat et contrôles de complétude. Les 100 web/docs et autres dépendances analysées selon pertinence sont suivis hors dénominateur. Pas de miroir intégral des sources Git, ni de synthèse-only ; matrice et analyses elles-mêmes intégralement accessibles dans le handoff. Références immuables, extraits courts déterminants, contenus locaux non récupérables rendus vérifiables sans secrets. Indiquer explicitement NOT READ/PARTIAL/UNAVAILABLE, ARBITRAGE REQUIS, sources et impacts ; une ligne présente ne vaut pas disposition argumentée. Contrôler 522 identités uniques, réconciliation des groupes et totaux, couverture des variantes et des informations à préserver, aucun retrait non justifié, pas d'écrasement de décisions ou preuves. Confirmer l'identité du snapshot et état projet avant/après, aucune modification du corpus.

**GO accordé : étape 3B analytique uniquement, et capitalisation du présent checkpoint D1.** Les propositions Cursor n'ont aucune autorité normative. ChatGPT est intégrateur de la revue finale, Morris arbitre le plan et GO étape 4. Aucune écriture projet locale (hors fichiers temporaires de revue autorisés), aucun commit/push projet, PR, merge, suppression, changement CI, environnement, autorité ou runtime. Seule exception distante : handoff L3 selon SFIA v2.6. Aucun lancement R6, aucun changement de statut produit. Étape 3 IN PROGRESS / R5 IN PROGRESS / ML5 OPEN / LIVRAISON 1 NOT ACCEPTED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.
