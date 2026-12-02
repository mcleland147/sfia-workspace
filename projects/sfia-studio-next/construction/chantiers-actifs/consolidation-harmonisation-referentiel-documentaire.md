# SFIA Studio Next — Conception de la consolidation et de l'harmonisation du référentiel documentaire

| Champ | Valeur |
|---|---|
| Date | 2 décembre 2026 |
| Version | v1.1 — périmètre simplifié, structure détaillée validée et checkpoint inventaire du 02/12 |
| Statut | DOCUMENTED / VALIDATED CONTENT BY MORRIS / CANDIDATE NOT MERGED |
| Nature | Contrat de conception et de préparation du macro-lot documentaire ; pas une nouvelle doctrine SEF |
| Périmètre | SFIA Studio Next uniquement, ML1–ML5 et convergences ; avant qualification intégrée |
| Autorités | Morris décide ; ChatGPT conçoit, analyse et revoit ; Cursor exécute les opérations techniques autorisées |
| Mandat de publication | GO Morris du 02/12 : création v1.0 puis actualisation v1.1 de ce seul document sur branche documentaire existante ; aucun déplacement, suppression, modification d'un autre document, code, PR, merge ou déclenchement volontaire CI |
| Base documentaire | docs/next-openai-studio-convergence-20261126 @ a01d1c8cf47af43f00672c3204eb9c4a6ee2275c (base v1.1 ; base v1.0 : 82f244356535333be5d9aa44c0d0d3013e02594b) |
| Main observé | 997897fd7cf914771e7d08e8030dc7123fab7d25 |
| Produit observé | d265611b19508401df2f53b9808bb6dc04ba4c82 |
| Handoff CI observé | 1ac64ab2174d2591387f7a64d7b31ac9e5e0a820 |
| Local | NON OBSERVÉ ; contrôle du worktree CI reporté par décision Morris ; aucune intervention sur ce worktree |
| Produit | R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / NOT ADOPTED |

## Décision Morris du 02/12/2026 — abandon de l'analyse sémantique

Morris limite ce chantier à l'organisation physique du référentiel. L'analyse sémantique et la consolidation des contenus sont abandonnées. Elles ne sont plus une condition d'intégration. Aucun contenu n'est fusionné ni réécrit pour cette raison.

Les travaux analytiques restent accessibles, sans devenir normatifs :

- Contrat parent v1.3 : `03f8f15731058e3aa0ea859c44567ef2480c1f56`
- Registre analytique v0.7 : `3fa6acc9826e2ea2e73d763e55b5d5a732f3d3a2`

La suite autorisée est le rangement physique, l'intégration de la CI déjà construite, puis le candidat global. R5 reste en cours. Aucune release, aucune adoption.

## 1. Intention et résultat attendu

Transformer le patrimoine documentaire accumulé depuis R0 en référentiel de connaissance, de construction, de qualification et d'exploitation de Studio Next tel qu'il existe aujourd'hui. Le lecteur doit pouvoir comprendre la vision, les exigences, le fonctionnement, l'architecture et les limites sans reconstruire la succession des chantiers et conversations.

Trois objectifs : intégrité structurelle (arborescence, nomenclature, navigation), intégrité documentaire (propriétaires canoniques, compléments, redondances, conservation), intégrité sémantique (cohérence code, exigences, décisions, preuves). Pas de réduction artificielle à deux ou trois monolithes ; pas de réécriture générale pour le seul plaisir de normaliser. Un document = une responsabilité utile, une information maintenue = un propriétaire canonique. Les autres documents référencent ce propriétaire.

Le présent chantier est un macro-lot cohérent. Il précède la publication et la première CI distante du candidat d'intégration. La CI Greenfield est un chantier distinct. Morris décide de reporter la vérification du worktree CI local et son intégration éventuelle au moment approprié : ce contrôle n'est pas un préalable bloquant de l'inventaire documentaire. Aucun accès, changement ou écrasement du travail CI local n'est autorisé par cette décision. La consolidation n'autorise ni publication de la CI ni intégration Git.

## 2. Références et état initial

Références : [SEF v0.2](../../governance/SEF.md) (SEF-09, SEF-15, §10), [convention de nommage validée](../../governance/product-naming-conventions.md), [Roadmap](../../governance/roadmap.md), [ENV-01](../../governance/environnements-recette-et-promotions.md), [versioning](../../governance/product-versioning.md), [vision fondatrice](../../cadrage/vision-cible/README.md), [dossier de préparation de qualification](../../validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md), [conception ML5](convergence-realisation-gouvernee-et-resultats.md), [suivi ML5](suivi-realisation-gouvernee-et-resultats-ml5.md). Les sources Git et preuves priment ; un document candidat n'est pas une décision adoptée.

### 2.1 Périmètre révisé — un seul corpus produit

Morris confirme le 02/12 que le socle est la branche produit `sfia/next-ml5-integrated-delivery-20261123@d265611b19508401df2f53b9808bb6dc04ba4c82`. La branche documentaire `docs/next-openai-studio-convergence-20261126@a01d1c8cf47af43f00672c3204eb9c4a6ee2275c` sert uniquement de source de compléments utiles. Main (`997897fd7cf914771e7d08e8030dc7123fab7d25`) reste la destination finale d'une intégration Git gouvernée ; pas d'inventaire indépendant de main, pas de réconciliation générale de branches, pas de force-push. Main est ancêtre du HEAD produit ; `0f1d37c3b055371c84c1f30e9bebe3d0efee41b2` est à 18 commits après main et ancêtre du HEAD produit (compare produit vérifié). Cette base n'est pas confirmée pour la branche documentaire dans le clone local, qui est shallow : `git merge-base` entre les deux HEAD retourne le code 1, `7e59f3271b40cc17f84d455d4ff49849f11d6773` est une frontière shallow dont l'objet conserve le parent `70ea57534689dd2ea69afd1447b6364575bf95ae` absent localement, sans graft ni replace ref. Aucune autre base n'est affirmée et aucune réparation d'historique n'a été faite. Un candidat de travail isolé issu du produit est privilégié pour la restructuration, sans constituer un référentiel concurrent ; création et opérations Git sous mandat distinct.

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

### 2.4 Limites et verdict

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

### 3.2 Mapping structurel candidat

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

Inventorier le corpus produit unique, les compléments ciblés et les variantes documentaires utiles de la branche documentaire, sans inventaire autonome de main. Pour chaque chemin : ref/blob, taille, type, rôle apparent, propriétaire présumé, statut, emplacement actuel, liens entrants/sortants, dépendances techniques, doublons et divergence. Distinguer preuves immuables, documents normatifs, contrats, index, compléments, études et documents de travail. Qualifier les limites de lecture ; aucun arbitrage de contenu à partir du seul nom. Le contrôle du worktree CI est reporté au moment de l'intégration éventuelle du chantier CI, conformément à l'arbitrage Morris du 02/12.

Sortie : manifeste unique, inventaire réconciliable, anomalies de structure, proposition de sous-dossiers et mapping individuel ; pas de mutation du corpus. État au 02/12 : inventaire physique complet, structure détaillée approuvée en orientation, mapping par règles établi ; manifeste individuel et contrôles exhaustifs de liens/consommateurs à terminer avant déplacement. Pas de cycle Cursor dédié à l'inventaire exploratoire ; ChatGPT termine le travail D0 accessible et les contrôles techniques non réalisables à distance sont intégrés au preflight de la restructuration Cursor, avec STOP avant toute mutation si incomplets.

### Étape 2 — Réorganisation et restructuration physique

Sur candidat documentaire isolé, créer les sous-dossiers cohérents dans les familles validées, déplacer les fichiers dans leur bon dossier et normaliser les noms selon le mapping. Préserver les deux variantes d'un fichier divergent lorsque nécessaire, avec provenance, jusqu'à la phase sémantique ; aucune résolution de conflit par « ours/theirs » automatique. Ne pas écraser un contenu ou résoudre une contradiction de fond à ce stade. Réécrire uniquement les références nécessaires à la navigation et à la traçabilité des déplacements ; préserver les références historiques par SHA. Les différences de contenu doivent rester récupérables à leurs refs sources.

Contrôler le bilan d'inventaire avant/après, conservation des fichiers/blobs/preuves, absence d'orphelins, collisions, liens et index, impacts des références externes. Produire le mapping source → cible et exceptions explicites. Gate structure : arborescence et hiérarchie sécurisées avant analyse de contenu. Aucun changement de code, CI ou environnement. La structure cible détaillée est validée en orientation ; les contrôles du manifeste et les actions Git effectives restent soumis au mandat adapté. Les 280 chemins HOLD ne bougent pas sans qualification d'impact. Aucun accès au worktree CI en cours n'est demandé pour ce lot : utiliser un espace de travail isolé vérifié.

### Étape 3 — Analyse sémantique de chaque document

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

ChatGPT porte l'étape 1 en D0, la conception documentaire, la qualification sémantique et la revue. Cursor exécute la restructuration, le preflight technique complémentaire, la mise à jour des références et les contrôles reproductibles sous contrat SFIA v2.6. Étapes 2–3 puis 4–5 peuvent être regroupées en deux cycles cohérents, sous réserve des gates réels et du routage applicable ; pas de cycle Cursor d'inventaire autonome. D0/D1 pour contributions documentaires proportionnées, D2 pour décisions/normes, D3 pour opérations techniques/suppressions/chemins protégés ; appliquer SEF §10. Chaque étape doit préserver les branches, les preuves et les environnements. La vérification du worktree CI local est reportée ; le chantier documentaire n'intervient pas dessus. Les éventuels conflits d'intégration CI seront examinés lors de l'intégration globale. Aucun merge automatique entre branches ni suppression, PR, push projet, changement de gouvernance ou CI distante sans GO adapté.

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

## 10. Portée de la validation du 02/12

Historique v1.0 : Morris valide la trajectoire, les principes d'harmonisation, l'arborescence de premier niveau avec exploitation/ et archives/, la séquence inventaire → restructuration physique → analyse de contenu → réconciliation → contrôle final, ainsi que la création et publication du document (ref immuable `a01d1c8cf47af43f00672c3204eb9c4a6ee2275c`).

Actualisation v1.1 : Morris valide le périmètre produit unique, la récupération ciblée des compléments documentaires, l'étape 1 directement dans ChatGPT, la proposition détaillée d'arborescence et la poursuite de la préparation. Il donne GO pour actualiser ce seul document directement sur Git ; il décide de reporter la vérification du worktree CI et son merge éventuel au moment approprié. Aucune intervention sur la CI locale ou distante n'est nécessaire pour l'étape 1.

La structure et les règles de classement sont validées en orientation ; les destinations individuelles, les renommages sémantiques, le déplacement des paquets techniques, les suppressions, les modifications normatives et les opérations Git de restructuration ou d'intégration restent soumis aux contrôles et mandats adaptés. Aucun déplacement, import effectif, fusion de contenu, PR, merge ou promotion n'a été exécuté. Le prochain résultat attendu est le manifeste individuel et le contrôle des dépendances avant toute mutation ; puis la restructuration sous contrat SFIA v2.6, sans cycle autonome d'inventaire Cursor. Ce document porte l'orientation validée, non un nouveau verdict de qualification ou de maturité.

