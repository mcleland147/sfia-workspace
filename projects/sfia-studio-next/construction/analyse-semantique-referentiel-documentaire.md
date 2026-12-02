# SFIA Studio Next — Analyse sémantique du référentiel documentaire

**Version :** v0.2 — 2026-12-02. **Statut :** ANALYSE CANDIDATE / ÉTAPE 3 IN PROGRESS. **Autorité :** ChatGPT, qualification D0 et capitalisation D1 sur GO Morris du 02/12/2026. Aucune modification normative ni adoption.
**Contrat parent :** [Consolidation et harmonisation du référentiel documentaire v1.2](https://github.com/mcleland147/sfia-workspace/blob/37a8e8ff4860f8e3e5374adb629e5a7c018c5575/projects/sfia-studio-next/construction/consolidation-harmonisation-referentiel-documentaire.md), §11 notamment.
**Objet :** registre unique des analyses A–E, puis synthèse transverse et plan de consolidation soumis à Morris. Ce registre est un document de travail du macro-lot, non un nouveau référentiel de spécifications produit.

## 1. Mandat, baseline et continuité

Le 02/12, Morris confirme de terminer l'analyse des cinq axes avant la consolidation, demande leur capitalisation systématique sur Git et autorise ChatGPT à choisir entre un document autonome et le document parent. Choix ChatGPT : un registre autonome unique, pour séparer pilotage/contrat de chantier et résultats analytiques détaillés. Création et mises à jour successives de ce seul chemin sur la branche documentaire candidate ; aucun changement de document source, code, CI, environnement, branche produit, main, PR, merge, suppression ou historisation physique. SEF §10 D1 ; ENV-01 N/A READ ONLY ; NO RELEASE. Les propositions D2 sont à arbitrer séparément.

| Référence | SHA / état |
|---|---|
| main | `997897fd7cf914771e7d08e8030dc7123fab7d25` |
| Candidat produit analysé | `sfia/next-ml5-integrated-delivery-20261123@d265611b19508401df2f53b9808bb6dc04ba4c82` |
| Source documentaire figée des variantes | `docs/next-openai-studio-convergence-20261126@d885b97e17f40b3aef63f3e93af4c7aac608de43` |
| Base de publication du registre | `docs/next-openai-studio-convergence-20261126@37a8e8ff4860f8e3e5374adb629e5a7c018c5575` |
| Candidat local restructuré | `docs/next-documentary-consolidation-20261202` ; NON OBSERVÉ directement ; état rapporté D270/M25/??291, HEAD produit, index vide |
| Mapping final | [Handoff 03aa1ca8](https://github.com/mcleland147/sfia-workspace/blob/03aa1ca85fdd8631233738edc87f0b34a428d948/sfia-review-handoff/latest-chatgpt-review.md) |
| Diffs cumulés | [Handoff 231310e4](https://github.com/mcleland147/sfia-workspace/blob/231310e461c1d8331dece5bb9a174cf5b3015b27/sfia-review-handoff/latest-chatgpt-review.md) |
| Snapshot local figé | SHA-256 `21207efd156b1d63cf0847962f2ea32a61842634e33ecd68aea4e066e48f13b6` |

522 actifs hors web (502 produit + 20 compléments), 25 variantes, 414 identiques, 108 réécrits mécaniquement sauf correction factuelle d'ascendance. 287 déplacements, 143 exceptions techniques maintenues. Réserves R1 ascendance et R2 UUID conservées, R3 complétude soldée au périmètre de la revue, Publisher 141 non bloquant. 100 web/docs à considérer selon leur responsabilité, hors dénominateur 522. Aucun réinventaire ni changement de baseline par publication de ce registre.

Ce nouveau fichier est un **delta de capitalisation post-snapshot**, non un 523e actif du manifeste historique. Destination locale proposée à l'étape 4 : `construction/chantiers-actifs/analyse-semantique-referentiel-documentaire.md`, à intégrer avec le delta v1.2 du parent déjà déplacé, sans écrasement du travail local, et sous mandat distinct. Le chemin de publication actuel est conservé jusqu'à ce raccord. Les nouveaux HEAD documentaires servent au pilotage uniquement, pas à l'analyse des variantes gelées.

État produit : R5 IN PROGRESS / ML5 OPEN / LIVRAISON 1 NOT ACCEPTED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

## 2. Méthode et suivi

Pour chaque actif textuel pertinent : ref/blob, chemin final, nature/autorité, contenu pérenne, historique, exigences/IDs/preuves, doublons/compléments/contradictions, propriétaire et section cible, traitement proposé, dépendances/risques/critères d'acceptation. Les binaires et paquets techniques sont qualifiés par provenance, intégrité, responsabilité et consommateurs ; ne pas prétendre avoir lu un binaire visuellement. Comparer les variantes avant consolidation, préserver les statuts historiques, les décisions originales et les réserves. Code observé décrit l'as-built ; il ne remplace jamais l'exigence validée. Divergence = KNOWN GAP. Pas de monolithe ni réduction numérique arbitraire. Tout retrait reste une proposition jusqu'à reprise démontrée et GO.

| Axe | Périmètre | État |
|---|---|---|
| A | Fondations, gouvernance, cadrage, sources d'autorité | Première qualification documentaire terminée, revue transverse à faire |
| B | Conception fonctionnelle, CKI, contrats de capacités | IN PROGRESS — 21/39 premières dispositions, 18 à qualifier intégralement |
| C | Architecture, UX/UI, contrats transverses et code | À traiter |
| D | Couverture, qualification, preuves, exploitation, as-built utiles | À traiter |
| E | Historique de construction, rationalisation et variantes restantes | À traiter |
| Synthèse | Propriétaires, reprises source→destination, contradictions, arbitrages, acceptation étape 4 | À produire après A–E |

Les axes structurent un seul macro-lot et ne sont pas des gates/cycles autonomes. Les conclusions sont candidates et révisables par confrontation transverse. Couverture cumulée A+B : 51/522 actifs avec première disposition (9,77 %), non un taux de complétude des exigences ou de preuve. Aucune clôture de l'étape 3 avant plan unique et revue Morris.

## 3. Axe A — Fondations et sources d'autorité

### 3.1 Sources et portée

Analyse capitalisée depuis les lectures Git du chat de reprise et de l'axe A ; source produit figée d265611b. Chemins ci-dessous relatifs à Next et inchangés par le mapping, sauf mention. Les 27 actifs textuels ont fait l'objet d'une première qualification documentaire ; les 16 décisions ont été consultées et la vision R1 lue par sections dans les passages précédents ; la restitution de certains lots de sources ayant pu être tronquée, ne pas certifier une lecture intégrale de toutes les décisions et politiques sans reprise des passages manquants. La vérification du SEF et des autres sources a été ciblée sur les sections applicables ; ne pas extrapoler une lecture exhaustive de toutes les sections ni une reconstruction indépendante de chaque diff. Les trois PNG sont identifiés par leurs blobs, sans inspection visuelle. Code observé seulement pour métadonnées versioning ; autres contrats à confronter B–D. Les 70 corrections de destinations dans Roadmap et huit décisions sont contrôlées dans le bilan v1.2, pas une nouvelle réécriture.

### 3.2 Matrice des actifs A — 30 entrées

| Chemin final | Blob source produit (ou référence) | Responsabilité / statut | Traitement proposé / destination |
|---|---|---|---|
| governance/SEF.md | ef85ba1eda6ce5eaddd75eca3ca299a10cd05ad4 | Méthode SEF v0.2 validée ; §10 D0–D3, macro-lots, gates et preuve | ACTUALISER statuts historiques, clarifier §7.3 après arbitrage A-02, préserver règles validées |
| governance/roadmap.md | a897997e8c2fbdc0f573852332fabc2b36cf6b85 ; final local 4ab140879535d63a21080a4ac95d9261cdd80f7c | Trajectoire vivante ; états historiques datés | CONSOLIDER + ACTUALISER état unique au checkpoint 02/12 ; reprendre variante, préserver liens adaptés et jalons |
| governance/product-naming-conventions.md | 9cdd253d84b73260b624c8856a62e6fbb5e7c87e | Convention VALIDATED, 12 règles | CONSERVER ; exemples non normatifs, IDs historiques préservés |
| governance/chatgpt-project-instructions-next.md | feb0bc0ea5e8a7ee36e151b304ece3b4e59cfc7f | Instructions externes Next-only validées | CONSERVER ; ne pas confondre avec instructions runtime Nora ; réglages UI non prouvés par Git |
| governance/environnements-recette-et-promotions.md | 14b61f0d1265cf85fcca09b028dd09bd8c71597f | ENV-01 validée D2, isolation, recette SHA, gates | CONSERVER norme ; renvoyer état d'application et réserves à exploitation/qualification |
| governance/product-versioning.md | 8bc93e0fafac0f981c446e978a37f5f93d183875 | Politique produit validée D2, SemVer/NO RELEASE | CONSERVER norme ; historique de delivery ailleurs |
| governance/decisions/2026-11-01-r0a-sef-v02-validation.md | bd439705bfaa394ad72b124fa0f5b3cc771bf079 | Validation SEF v0.2 et §10 | CONSERVER original ; SEF propriétaire normatif |
| governance/decisions/2026-11-02-r1-cadrage-formal-exit.md | f18644bd3c26d2f375118cd13112fb73da4baf5c | Sortie R1 avec réserves, 9 domaines/7 E2E | CONSERVER ; vision propriétaire de cadrage |
| governance/decisions/2026-11-02-r2-functional-exit.md | 8e9faba4c63ea1274bfa9bb309c8f995f05c3dec | 9 specs, 300 RG, 241 PF, 15 CKI/50 relations, 66 réserves initiales | CONSERVER ; contrats R2/CKI et registre de couverture |
| governance/decisions/2026-11-03-r3-ux-formal-exit.md | c173c55cc7cf561e34a088802b7b1e489ccc852e | Sortie UX en conception et clarifications activité/STOP | CONSERVER ; UX et D3/D6/D7/D8 |
| governance/decisions/2026-11-04-r4-architecture-exit.md | df938670a8c576a76de79bce8b34cd7260d906cc | ADR R4-01..04 et DATA-01, réserves | CONSERVER ; architecture et exploitation |
| governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md | 73ba32488ad216fd05b10eeec761f676121e47cd → f34b951b31fb2b2ddaa934158a42833875714351 | Trajectoire ML2, valeur cognitive, observabilité | CONSERVER ; D3, contrat observabilité et qualité |
| governance/decisions/2026-11-07-convergence-ux-arbitrages.md | 04403f567241168c8cbdad4705408936118cd757 → f15d0c3ae71a3a2c1c39d53b82917a98db37e1c4 | A1–A3, reprise et révision, pas de moteur concurrent | CONSERVER ; D1/D2/D4 et UX |
| governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md | 508f3aa4753149775c7e15e6a1384a7782121d0b → 3677a2e54532e9668c1262a3f983a93b00680f1 | P1–P3, F1/F2, variantes et fidélité | CONSERVER ; contrats UX applicables |
| governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md | eb68b613af17f15213a7428404d21c27dbe591b5 | DEC-GIT-A..F, publication native/technique Cursor | CONSERVER ; D6–D9 et vision |
| governance/decisions/2026-11-07-ml4-ux-validation-convergence.md | 7a8f8b55302350f0cdf734221e29de573168e1d6 | Séquencement historique, Figma | CONSERVER ; roadmap et UX |
| governance/decisions/2026-11-07-pilotage-decisions-formal-exit.md | b198e04cbc8fe644ca8a5530bff3fde779b56ec7 → dd2024d562968e9f8d2fa6685b3ec4477f0007b9 | Clôture bornée ML3, D5/D6/CKI | CONSERVER ; couverture/roadmap |
| governance/decisions/2026-11-10-r5-reconciliation-convergence-trajectory.md | 2ab48833b1306553b2ce7060460226be9802fa74 | Trajectoire ML4B/ML4C | CONSERVER ; roadmap historique |
| governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md | a9f7823128fe5652d3b80df2fd3df98d2e5fc99e → af97aa3a5259891c3aff590687d47f346a8043b1 | Séparation ML4C/D, convergence | CONSERVER ; roadmap et contrats |
| governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md | c4a0337f1243180fcec3d9fadebd180a6b33c9e6 → 22bb8816dd4656e47f145d773b690aa96ad8c3de | Gate B, X-01..08, réserves | CONSERVER ; qualification |
| governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md | ebaa5665c87099146d70c9445ff981bbcaf7fc2a → cddd11fd3441ea57d43f40717542f7c24d58c6c8 | SEM-01..08, exigences permanentes | CONSERVER ; D3, contrats propriétaires et architecture cognitive |
| governance/decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md | b297c93dd0085998961a62a6cc8c1aa88262b9ed → ef1e0fce4536d22ae60be077cffae5252eac30e3 | Clôture ML4C conditionnée et réserves | CONSERVER ; couverture/roadmap |
| cadrage/vision-produit.md | 8641209f2a2bfe06874939041605c2228a8bffb8 | Vision validée R1, compléments et historique | CONSOLIDER + ACTUALISER prescriptions applicables et orientation ; transférer seuls faits delivery/recette aux propriétaires |
| cadrage/conduite-intentions-continuite-cognitive-nora-studio.md | caba62b74bf45b068b18f96b3bd7798e021b7102 | Cadrage complémentaire validé en contenu 10/11 ; mission de bout en bout | CONSERVER autonome ; renvois D3/D4/D6–D9, sans architecture prescrite |
| cadrage/vision-cible/README.md | 3854bf75b321b7d5409807a0116267355764d8b5 | Index fondateur, non spécification | CONSERVER |
| cadrage/vision-cible/assets/01-pilote-nora-capacites.png | 5d3bd7592e8d9e46722167e93eaeb56e60f362ab | Vision originale | CONSERVER octets |
| cadrage/vision-cible/assets/02-cockpit-architecture-conceptuelle.png | 93e0b6ff596f85067a15aaf081c129add390002e | Vision originale | CONSERVER octets |
| cadrage/vision-cible/assets/03-mission-execution-restitution.png | 226316f5ce09cc3c53e6d8ed274b8c80598a2706 | Vision originale | CONSERVER octets |
| README.md | bf238678d1f2173fb67ab6c6239f8472d7361cea | Navigation générale, statut 02/11 obsolète | ACTUALISER structure et liens, renvoyer vers Roadmap |
| CHANGELOG.md | 493308afe6c71d8e4fa68d6eb057bbbd4d294f93 | Versions promues ; nombreux Unreleased ML1 historiques | CONSERVER + RATIONALISER ; transfert des entrées utiles vers delivery-history après vérification, aucune release inventée |

Flèche de blob = source → final après corrections de liens, selon mapping. 25 CONSERVER, 2 ACTUALISER, 2 CONSOLIDER + ACTUALISER, 1 CONSERVER + RATIONALISER ; aucune suppression. Les dispositions sont des propositions. L'historique des livraisons (construction/delivery-history.md) relève d'un axe ultérieur, n'est pas compté dans les 30.

### 3.3 Constats et reprises ciblées

| ID stable du registre | Constat et source | Proposition / acceptation |
|---|---|---|
| A-01 | SEF §10 se dit encore CANDIDATE alors que décision 01/11 valide v0.2 et la contribution directe | Actualisation factuelle D2 à valider ; préserver la norme, pas de v0.3 implicite |
| A-02 | SEF §7.3 et §7.1 : doctrine v3 30–37 gardant autorité jusqu'à migration explicite ; R1 §2.38 et R2 : capitalisation sélective, pas de reprise automatique DoctrinePackage | ARBITRAGE REQUIS potentiel, instruire B (méthode contextualisée, instructions, héritage, évolution) ; ne pas abroger implicitement l'ancien corpus ni rouvrir l'ancien chantier |
| A-03 | Roadmap : plusieurs « état courant » datés, dont états ML4/ML5 dépassés | État unique courant, snapshots historiques explicites, liens conservés ; distinguer main/candidat/recette/GO, actualiser au dernier checkpoint prouvé |
| A-04 | README racine : R3 NOT STARTED, Next NON IMPLÉMENTÉ, ancienne navigation capitalisation/ | Navigation vers familles finales, état synthétique et lien Roadmap, pas de deuxième registre de statut |
| A-05 | Vision R1 §2.15, §2.11, §2.33 et addendum 07/11 : supersessions explicites | Restituer orientations courantes, dater et conserver historique : Nora sas/projet, fil unique, deux vues et points ouverts, publication documentaire native/technique Cursor |
| A-06 | Cadrage 10/11 continuité cognitive : intention → qualification → opération → résultat → continuation/reprise ; absence d'outil direct ≠ incapacité Studio ; autorité séparée | Garder document autonome, transposer exigences dans propriétaires B/C, confronter reprise/idempotence/effets réels, ne pas déduire une architecture |
| A-07 | Décision SEM 12/11 : qualification sémantique, élimination des routeurs lexicaux métier, gardes déterministes légitimes, séparation qualification/autorisation, persistance/reprise | Préserver SEM-01..08, confronter D3 et chaque propriétaire d'effet au code et preuves, signaler KNOWN GAP |
| A-08 | ENV-01 état historique ML1, réserves cookies/CI ; politique versioning et code | Ne pas actualiser rétrospectivement les observations ; distinguer norme, état exploitation et preuve. Cookies et restauration non soldés par merge ; CI chantier distinct, non rouvert |
| A-09 | CHANGELOG : Unreleased ML1, politique §4 veut distinguer journal des deliveries et releases promues | Récupérer faits/IDs/preuves non redondants vers delivery-history, conserver provenance ; aucune version promue sans gate |
| A-10 | Nommage, instructions externes et trois schémas fondateurs | Préserver sans réécriture ; CKC historique/CKI courant à qualifier en B, aucune renumérotation des IDs de traçabilité |

Ces IDs sont ceux du registre, les numéros de constats employés dans les premiers messages n'étant pas un référentiel normatif. A-01 à A-04 correspondent à la dernière synthèse A. Aucun arbitrage nouveau consommé.

### 3.4 Prescriptions et propriétaires à vérifier en B/C/D

- R1 neuf domaines et sept E2E historiques ; R2 300 RG, 241 PF et 66 réserves initiales ; 15 CKI/50 relations. Les comptes sont historiques, non la couverture actuelle. Préserver IDs, exigences, scénarios, réserves et provenance.
- Pilote seul décide ; Nora qualifie, produit, conduit et interprète ; Studio contrôle et réalise ses opérations, Cursor intervient sur mandat technique ; D6/D7/D8/D9 ne doivent pas se confondre.
- ADR R4-01..04 : modularité, persistance PostgreSQL/continuité sas-projet, autorité/contrat/effet/preuve, intégrations bornées ; DATA-01 séparée. Vérifier attribution exacte dans C plutôt que présumer la couverture.
- A1–A3, P1–P3, F1/F2 : reprise préparation, révision D4, shell partagé, géométrie et fidélité ; UX propriétaires à qualifier en C. DEC-GIT-A..F dans D6–D9 ; SEM-01..08 dans D3 et contrats d'effets ; X-01..08 et réserves ML4C dans D.
- Vision propriétaire de la finalité et des frontières ; le cadrage de continuité du 10/11 porte l'exigence de conduite bout en bout ; R2 propriétaire des règles et états ; UX de l'expérience ; architecture du mécanisme ; construction de l'as-built historique ; qualité des preuves ; exploitation des manifestes. Pas de fusion monolithique.

### 3.5 Comparaison des variantes figées

| Actif | Produit d265611b | Docs d885b97e | Comparaison LCS lignes | Destination proposée |
|---|---|---|---|---|
| Vision | 8641209f2a2bfe06874939041605c2228a8bffb8 ; 1186 lignes | 9305cba47a56ad08f3d1045e044d9b0dfce24006 ; 1201 | 1186 communes, +15/-0 | Faits 24/11 post C22, UAT Pilotage360 dans qualité/delivery après contrôle de présence ; vision inchangée sur le fond |
| Roadmap | a897997e8c2fbdc0f573852332fabc2b36cf6b85 ; 533 | e5f479d9fe9f0d5f0a0cbf8dffb888bcb076e559 ; 566 | 533 communes, +33/-0 | Intégrer jalons 24/25/27 novembre, allocation/FinOps, MaintiPlan suspendue après T08 ; compléter jusqu'au 02/12, liens locaux préservés |

Additions sans suppression ni substitution de lignes. Aucun merge automatique ; vérifier que chaque fait repris est déjà présent ou transféré sans perte, à son SHA et niveau de preuve. Ne pas transformer les statuts du 27/11 en état courant du 02/12.

### 3.6 Vérification versioning et checkpoint

Code lu sur d265611b : `web/src/lib/product-version.ts` blob 27594052210b914a11fafff4e12e142b1ab1c691 et `web/package.json` blob 77e687fbc8b4847e5f2a58de3095a0b1611140c1 : version technique 0.0.0-dev ; 0.1.0-rc.1 proposée non attribuée ; NO RELEASE / STABLE NOT AVAILABLE. [Handoff RECETTE 02/12](https://github.com/mcleland147/sfia-workspace/blob/49bf7b240cba6dcdf7c413b99f071510273ec3af/sfia-review-handoff/latest-chatgpt-review.md) rapporte mise à disposition technique du candidat d265611b, migrations 030/031, données préservées, LIVE/REAL configuré sans campagne métier ni appel fournisseur. Configuration ≠ effet exercé ≠ acceptation. Aucun runtime local directement observé.

### 3.7 Conditions d'acceptation de la future consolidation A

1. Chaque décision originale préservée avec sa provenance ; les 70 liens corrigés restent corrects, aucun changement normatif silencieux.
2. SEF §7.3 et §10 clarifiés sous gate D2 si nécessaire, sans confusion doctrine produit/méthode externe.
3. Vision sans orientation active concurrente, compléments pérennes conservés, historiques accessibles et références aux propriétaires B/C/D.
4. Roadmap et README cohérents avec refs, jalons, réserves et trajectoire ; une seule autorité d'état courant.
5. Les +15 et +33 lignes des variantes sont intégralement qualifiées ; chaque information utile reprise ou conservée avec provenance, aucune perte ni écrasement des liens locaux.
6. ENV-01/versioning restent normatifs, manifestes/observations datés ; CHANGELOG ne présente aucune release non promue.
7. PNG originaux inchangés et référencés ; pas de claim visuel.
8. Aucun effet sur web, CI, données ou environnements ; contrôle diff, liens, références et gates avant intégration.

**Verdict A :** ANALYSE SÉMANTIQUE AU PÉRIMÈTRE DOCUMENTAIRE BORNÉ TERMINÉE / PROPOSITIONS CANDIDATES / CONFRONTATION INTER-AXES OUVERTE. 30/522 premières dispositions, 0 suppression. Limites : lecture du SEF ciblée, absence de reconstruction indépendante exhaustive des 108 diffs, code fonctionnel hors périmètre de cette première passe, PNG non inspectés, worktree local NON OBSERVÉ. Le verdict n'est ni validation de cible ni preuve de comportement.

## 4. Axe B — Conception fonctionnelle et CKI

**État : IN PROGRESS — première passe R2 et corpus CKI qualifiés ; contrats fonctionnels détaillés et confrontation code/preuves restant à poursuivre.** Pas de nouvelle validation de contenu ni de clôture d'axe. Source produit d265611b, variantes documentaires figées d885b97e, chemins finaux du mapping 03aa1ca8. Le contrôle de refs du 02/12 confirme main et candidat produit inchangés ; le HEAD documentaire 2f5a28a5 contient déjà le registre v0.1, relu intégralement avant cette mise à jour. La baseline analytique reste figée. Worktree local NON OBSERVÉ.

### 4.1 Périmètre et couverture

39 actifs au périmètre principal : 21 conception-fonctionnelle/ et 18 cki/. Les 39 entrées sont identifiées dans le mapping final ; 21 reçoivent ici une première disposition motivée (18 CKI, index R2, revue de cohérence CKI, revue formelle R2). D3 et D5 ont fait l'objet de lectures ciblées des règles de méthode et de cycle ; ils ne sont pas comptés comme qualifiés intégralement. Les contrats additionnels et les preuves restent à instruire, sans créer de sous-cycle indépendant.

Comparaison par SHA des deux répertoires aux refs figées : les 18 CKI sont identiques produit/docs et identiques au mapping local. Pour conception-fonctionnelle/ à la source, 13 fichiers communs sont identiques entre refs, une variante divergente de préparation cognitive et réalisation technique (produit f511ec01e9ecfd9f5c4ec57f9534de9041d73ae3 / docs e1190a9d5fe7a583f85cc836e036c7510f0054fd), deux compléments docs-only (allocation et continuité cognitive). Les cinq contrats relogés depuis construction/ sont à comparer à leurs sources respectives ; aucun verdict de fusion sur les variantes non lues. L'index R2 est réécrit mécaniquement dans le candidat local ; la lecture porte sur son corps source et le mapping, sans reconstruction indépendante du diff spécifique revendiquée.

### 4.2 Matrice des dispositions — 21 actifs

| Chemin final | Blob source (→ final si différent) | Responsabilité / connaissance à préserver | Traitement proposé |
|---|---|---|---|
| conception-fonctionnelle/README.md | 874d4d52be567d56a62037095d3d62a63c663051 → de728200d21e867a3c40725a50fc0ff6610da7ed | Index R2, neuf propriétaires, contrats de rédaction, compatibilité, gates, compléments R1/R2, ML4/ML5 | ACTUALISER navigation et état courant ; réconcilier sections historiques et indexer contrats utiles après analyse complète ; garder les faits datés |
| conception-fonctionnelle/revue-formelle-sortie-r2.md | 8702ed4fbe0343b441053d75d71a28599de3c4a5 | Rapport de sortie daté, G1–G7, 66 réserves, décision post-revue | CONSERVER comme preuve documentaire historique ; historisation physique éventuelle à qualifier en E, pas de réécriture rétroactive |
| conception-fonctionnelle/revue-de-coherence-des-cki.md | b06fe5c09a452b200144e2f4869cba502e8a35de | Revue des 15 spécialités et 50 relations ; validation du contenu et réserves de valeur runtime | CONSERVER historique de revue ; index CKI renvoie, ne pas transformer en preuve d'usage |
| cki/README.md | f59d754db8bfd771f00c90405b8df5ccbb5aa023 | Catalogue, contrat de contenu, frontières D3–D9, A1–A6, dix tests de valeur, provenance et validation | ACTUALISER état d'usage/documentation uniquement après réconciliation C/D ; préserver la version des fiches et le statut historique |
| cki/manifest.v0.2.0.json | c331ec571ca2a2e4508976aab4041ae7c00cfbcf | Manifeste consommé par code, 15 identités/fichiers/versions/SHA256 | CONSERVER octets et chemin ; changement versionné avec mandat technique, consommateurs et preuve de continuité |
| cki/relations-methodologiques-cki.md | af4f94d90c0951bce6bbb6410314677ab19d079e | 50 relations T/A/R/E orientées, conditions et apports, tests négatifs ; non workflow | CONSERVER ; unique carte éditoriale ; pas de transfert vers un graphe normatif ou une deuxième autorité |
| cki/01-cadrage.md | df6ef6bedafbaf4c3e1fe2dd962ebfa948dfae7d | Symptôme/problème/solution, acteurs, valeur, hypothèses, périmètre et alternatives ; E2E 01/02/03/04 | CONSERVER octets ; expertise distincte |
| cki/02-conception-fonctionnelle.md | 6ccaa4649dcc7c68a2b51d3d6fbf239ef5bd39cc | Comportements, états et invariants, propriétaire unique, cas négatifs, oracle ; E2E 01–07 | CONSERVER octets ; ne pas absorber les specs produit |
| cki/03-architecture-fonctionnelle.md | 351afce7501a2749d952b69e7bc386b9f7404ef0 | Capacités, flux, frontières d'autorité, couplage, simplification ; E2E 02/04/05/06/07 | CONSERVER octets ; distinct de 02 et 06 |
| cki/04-ux-ui.md | 9dc4b30fb5afccceb3338439a5f01fc014503089 | Tâches, fil, charge cognitive, états honnêtes, accessibilité et tests d'usage ; E2E 01–06 | CONSERVER octets ; pas de contrat Figma concurrent |
| cki/05-backlog-user-stories.md | 3d2c5a5e30b5f1f2f210aac69cb74060cf4c7011 | Découpage par valeur, vertical slicing, dépendances, priorisation et critères ; E2E 02/03/05/06 | CONSERVER octets ; pas de backlog imposé |
| cki/06-architecture-technique.md | bb77b9cded392b46f536869b66708ae7c489ebce | Options, ADR, réversibilité, flux de confiance, reprise et qualité ; E2E 04/05/06/07 | CONSERVER octets ; pas d'ADR adopté par guidance |
| cki/07-integration-devops.md | e2b62b57a45dc463f06bbdac6917823dbadb8fcc | Build/test/artefact, environnements, contrôles, promotions, récupération et feedback ; E2E 05/06/07 | CONSERVER octets ; CI verte non autorisante |
| cki/08-delivery-implementation.md | cd4f290516b8a1d0759f208fb8eef345d63450df | Construction bornée, code/tests/docs, contrats frontend/backend, dette/exit et preuve ; E2E 05/06/07 | CONSERVER octets ; aucun mandat d'exécution induit |
| cki/09-qa-validation.md | 5b045206c597945cbca5094038d3e7ac81873ee9 | Oracle, falsification, preuves distinctes, risque, réserves et non-régression ; E2E 03/04/05/06/07 | CONSERVER octets ; D8 reste propriétaire des verdicts |
| cki/10-securite-rssi.md | 34e191eee8efd059488f2a6949506761c0dab844 | Actifs/confiance, abus, point d'effet, secrets et risque résiduel ; E2E 04/05/06/07 | CONSERVER octets ; sécurité applicable même sans cycle dédié |
| cki/11-deploiement-release.md | 0907f53a685b68188c86bd7621676da7adb13908 | Exposition réelle, préparation, abort/rollback/compensation, suivi ; E2E 05/06/07 | CONSERVER octets ; release distincte de merge/adoption |
| cki/12-observabilite-run-readiness.md | d1b5649e65dbfaaea6ccba1a97201a733dc91b29 | Pannes significatives, signaux/action, SLI/SLO, corrélation, runbooks ; E2E 05/06/07 | CONSERVER octets ; pas de seuil ou moteur d'incident inventé |
| cki/13-pr-readiness.md | cd58cda417093fe771b54f2693b073aa890ab226 | Diff, périmètre, contrôles, fraîcheur de base et statuts Git ; E2E 05/06/07 | CONSERVER octets ; READY non autorisant et Git facultatif |
| cki/14-post-merge.md | f0e94a1f11edea3c5f8a727963aa4ad2a1a69125 | Git effectivement intégré, réconciliation, réserves et continuité ; E2E 04/06/07 | CONSERVER octets ; ne pas créer un post-merge fictif |
| cki/15-capitalisation-rex.md | 8be239d229b1e1545fb55eb931f35b91a4dd5779 | Faits/interprétation, causes, transférabilité, amélioration gouvernée et confidentialité ; E2E 03/04/06/07 | CONSERVER octets ; aucun changement de méthode automatique |

Les quinze fiches ont été lues intégralement à d265611b et confrontées au catalogue, aux frontières et aux relations. Elles partagent des rappels de non-autorité, de guidance autonome, de maturité qualitative et d'évaluation ; ce ne sont pas des doublons supprimables par principe : chaque fiche est autonome et consommée comme contenu spécialisé. Les 18 actifs CKI sont tous identiques par blob aux deux refs figées et au mapping final. Les empreintes SHA256 des quinze fiches inscrites au manifeste n'ont pas été recalculées indépendamment dans cette passe. 19 CONSERVER, 2 ACTUALISER ; aucun retrait proposé. Les décisions R2 déjà comptées en A ne sont pas recomptées.

### 4.3 Constats transverses B

| ID | Constat sourcé | Traitement et critères |
|---|---|---|
| B-01 | Index R2 §§1–5, 18–21 et décision 02/11 : neuf propriétaires canoniques, 300 RG / 241 PF / 7 E2E à la clôture ; 66 réserves historiques dans les specs, pas de moteur parallèle | Préserver D1 accès/portefeuille, D2 création/sas, D3 Nora, D4 connaissance/sujets, D5 trajectoire/cycles, D6 autorité, D7 réalisation, D8 preuves, D9 Git. Réintégrer les compléments au bon propriétaire après confrontation, maintenir les IDs et statuts, aucune renumérotation ni confusion avec tests exécutés |
| B-02 | CKI 15 fiches v0.2, matrice 50 relations et manifeste v0.2.0 ; contenu validé 02/11 (PR #640), pas d'autorité supplémentaire ; code de résolution et projection éditoriale consomme les octets et SHA256 | Conserver corpus versionné tel quel ; les rappels communs sont utiles à l'autonomie de chaque fichier. Évolution future sous mandat spécifique avec version, maintien des pins et tests, pas de correction même rédactionnelle isolée |
| B-03 (A-02) | D3 RG-METH-001..016, D5 RG-TRJ-017..029 et 037..040, CKI README §§1,6,8 : méthode option A, contextualisée/versionnée, absence possible, choix par Pilote, D5 état durable/D6 autorité/D3 interprétation, CKI non opposable ; exclusion explicite d'héritage automatique DoctrinePackage/v2.6 | Distinction proposée pour arbitrage D2 : méthode externe SEF/SFIA v2.6 gouverne la construction Next ; méthode produit choisie par le Pilote, pas de reprise automatique ; ancienne doctrine reste historique/applicable seulement selon portée explicitement décidée. Ne pas révoquer implicitement SEF §7.3. Vérifier le contrat D6, l'architecture et le code avant conclusion transverse |
| B-04 | Index R2 contient des états de publication et d'implémentation successifs, jusqu'à la clôture R2, addenda 03/11, observabilité candidate 05/11, synchronisation 07/11 | Clarifier section actuelle et séparer histoire ; ne pas modifier la revue formelle datée ni transformer les extensions candidates en règles validées. Le delta Inspection +24 RG/+18 PF (324/259) est un état historique après clôture, pas un nouveau total courant. Les 41 RG-GIT/36 PF-GIT après compléments et N-01..27 ne sont pas à compter deux fois |
| B-05 | CKI README affiche N/A NON IMPLÉMENTÉ et R3 NOT STARTED comme dans les étapes historiques ; code résolveur et projection éditoriale existent sur candidat produit | Actualiser l'index CKI pour distinguer contenu validé, mécanisme implémenté et valeur cognitive LIVE non démontrée au présent contrôle ; ne pas modifier les 15 contenus validés pour changer leurs mentions historiques |
| B-06 | Matrice CKI §1–4 : T transmission, A approfondissement, R retour, E éclairage ; aucun enchaînement automatique, deuxième CKI, whitelist ou gate. FinOps/GreenOps hors catalogue initial | Garder unique carte de conseil, distinguer la gestion FinOps/WEB du produit des disciplines de conseil ; nouveau CKI éventuel seulement si besoin et décision, pas comme effet de la consolidation |
| B-07 | Index R2 §§23–25 : 4 engagements, 6 volets, instruction exacte, 9 rubriques de restitution, activité/arrêt/reprise ; extension diagnostic transverse sans dixième domaine | Reprise ciblée D3/D6/D7/D8 et C/D, préserver frontières et preuves. Ne pas rendre les compléments d'observabilité candidats normatifs par consolidation |

### 4.4 Confrontation technique bornée CKI — code observé au SHA produit

- web/src/domains/pilotage/cki-resolve.ts (879a35e25f8ae7ee1db0700705f39383982bdc90, lu) : CYCLE_TYPES/CYCLE_CKI, version 0.2.0, manifeste et résolution via SFIA_CKI_ROOT ou chemins relatifs. resolveForOpen vérifie SHA256/version/entrée approuvée ; pin et références conservés. resolvePinnedCki refuse la divergence sans substitution ni nouveau pin silencieux. ASSOCIATED, RESOLVED, UNAVAILABLE distincts ; DELIVERED seulement si contexte effectivement attaché par appelant. La présence des fonctions ne prouve pas tous les appelants, ni un appel Nora LIVE.
- web/src/domains/pilotage/cki-editorial.ts (a0301f0a615abe1844b15292c4eeb63563342d99, lu) : projection éditoriale en lecture seule du Markdown vérifié (titre, résultat, pertinence et trois angles). Des expressions régulières parsèrent la forme éditoriale, pas une intention métier. Les intitulés/rubriques/format des fichiers sont donc une interface technique supplémentaire ; pas de refonte de titres sans vérifier les consommateurs.
- web/tests/unit/cki-editorial.test.ts (aa4ffd126a04f5906859443d66dbe04c315fb59e, lu) : tests déclarés pour 01/02, pas preuve de couverture des 15 ou de valeur cognitive. web/tests/unit/ml3-cki-intent.test.ts (d2853e2831faf47099545870ab763cfc856262ac, lu) : exige NONE sur exemples lexicaux, cohérent avec SEM-02 ; pas de preuve sémantique LIVE. Aucun test exécuté ici, aucun runtime observé.
- Risque de consolidation : une correction éditoriale des fiches, modification de version, chemin ou manifeste peut rendre le pin UNAVAILABLE et affecter l'UI/chargement Nora ; une nouvelle entrée seule n'étend pas le catalogue de code. Conserver intégralement les 15 fiches et le manifeste. Si besoin d'évolution : inventaire consommateurs (build, packaging, DB/pins, contexte Nora, UI, tests), stratégie de version/migration explicite avec D2/D3 et non-régression, pas de changement dans ce lot purement documentaire. Rechercher en C/D les preuves d'unicité de cycle, pin/résolution/délivrance et gain cognitif, conditions de sortie des réserves D5. Pas de claim ADOPTED.

### 4.5 Reste à analyser dans B — 18 actifs, sans nouvelle demande de GO analytique

| Chemin final | Source / orientation de contrôle (pas une disposition finale) |
|---|---|
| conception-fonctionnelle/acces-et-portefeuille.md | adc5edf373c59e0834fb30f0c2a844cb4d768399 ; D1, identité/session/isolation/navigation |
| conception-fonctionnelle/creation-de-projet-et-continuite-du-sas.md | 765c680284996e0373ce36aa8ffe13da215be845 → 0ac5d339091079f22f0d9bd348df4f76d3dd7731 ; D2, création, idempotence, fil, documents |
| conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md | 6a20f1515b4579f2160e13f548eb11de3f9380fd → c0d08ba43adcbac9027c3f5c553b23ba7e775943 ; D3, lecture partielle règles de méthode effectuée, reste intégral et interfaces |
| conception-fonctionnelle/connaissance-sujets-et-continuite-du-projet.md | 4636d088cccec8e05470148f8566395fb262d3b1 ; D4 mémoire utile, documents, sujets, provenance |
| conception-fonctionnelle/trajectoire-cycles-et-guidance-cki.md | bdd180ff69c619db86b5d3eac8a4d54ee4dd8d0b → e9a1bb0aa606ca5882047a17ae8c5096910b824f ; D5, lecture §2.5/§3 effectuée, reste parcours/addenda/preuves |
| conception-fonctionnelle/decisions-et-gouvernance-du-pilote.md | 064245c1bb901c3bc3b875a363f7bf40f85bb470 ; D6 HumanDecision, GO et STOP |
| conception-fonctionnelle/realisation-operationnelle-gouvernee.md | 1fefa7767dbc3ef6fddc36bdfb4a9bd5d6db4d0c ; D7 contrat/exécution/reprise |
| conception-fonctionnelle/resultats-et-preuves.md | 2c30fb2fe6219c4e17b6720794fe60325563b86b ; D8 qualification/rubriques/réserves |
| conception-fonctionnelle/integration-git-gouvernee.md | 664cbee23042d48af4e8213230b8be89530bfec1 → 04b510c2417b10add9c42c7ffd2b1e1b13168e10 ; D9 et DEC-GIT |
| conception-fonctionnelle/contrat-fonctionnel-depots-git-et-conduite-nora-candidat.md | 5d52aa625e73e2753253bea5cb448f8026403c17 ; candidat Git, confronter D3/D6–D9 et E08 |
| conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md | f511ec01e9ecfd9f5c4ec57f9534de9041d73ae3 / variante e1190a9d5fe7a583f85cc836e036c7510f0054fd ; comparer intégralement, D3/D6–D8, Cursor ML5 |
| conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md | e1c2461754e0b9173e07c2d1daf612bf7038688d → 35d46d2439a36afdbc2d4678f0e370b5785ba3ec ; complément docs, distinguer valeur fonctionnelle et mécanisme architecture |
| conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md | 1a5f822f650442ba8325287dcfc65c81e9113e6e → 1a1c80036df66412b3b3fce521ebf74cb8d93c69 ; complément docs, confronter A-06 et D3/D4 |
| conception-fonctionnelle/nora/cadrage-correctif-continuite-pilote-nora-documents.md | source construction/convergence-fonctionnelle/ même nom, 14f3261e6817e2c74423442eb2239d92153898c8 → 9ac7a93f85e74afba2fdf3cd882ad35b69a60fbc ; continuité et documents |
| conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md | source construction/convergence-fonctionnelle/ même nom, 88f387aa3ae847a5098e6d0d620d8da9a36d71ee → 3314cba14c7025ceffcc901bbe41292d921a5ac6 ; SEM-01..08 et propriétaires effets |
| conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md | source construction/convergence-fonctionnelle/ même nom, 8cfd6fd45d5157ab9eefa50bf3056c223b02a683 → fe546fec492b8bd470db2c7f8ece6c8b7284abf9 ; convergence, IDs et critères |
| conception-fonctionnelle/nora/convergence-openai-studio/cognition-specialisee-et-intelligence-documentaire.md | source construction/convergence-openai-studio/ même nom, c37463d0014f676ba7f5b04c560ab548c40e132d ; expertise et intelligence documentaire |
| conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md | source construction/convergence-openai-studio/ même nom, 42f50002067ceeebefac954e811a5c9aaf0021ec → 0b1ab0f40c9137f0c627a13d1418306f6101986e ; contrat de convergence et variantes à qualifier |

### 4.6 Acceptation de la future consolidation et continuité

- Préserver propriétaires D1–D9 et les références historiques R2/Inspection/compléments, aucune règle déplacée sans identité et provenance, aucun changement normatif silencieux.
- Corpus CKI identique en octets, manifeste et consommateur compatibles ; distinguer expertise, méthode et autorité, documenter état de preuve réel et les réserves.
- L'index R2 ne doit ni répéter les prescriptions des neuf specs, ni devenir un journal concurrent de Roadmap/delivery-history ; la revue historique reste accessible.
- Qualifier A-02 avec D6 et architecture, soumettre clarification SEF sous D2, pas de décision anticipée.
- Lire intégralement les 18 actifs restants, comparer leurs variantes et extensions, confronter code et preuves selon le comportement examiné, puis établir propriétaires/sections et conditions de reprise. Aucune clôture B ni passage C sans bilan du périmètre et limites explicites ; aucun nouveau GO requis pour poursuivre la lecture.

**Verdict intermédiaire B : 21/39 premières dispositions, 18 à qualifier intégralement. A+B : 51/522 (9,77 %) premières dispositions documentaires, hors web/docs.** Analyse de comportement produit complète NON QUALIFIÉE — sources et preuves encore à confronter. Aucun test lancé, aucun effet produit, pas de suppression, aucun gate consommé. Les conclusions sont candidates et seront réconciliées lors de la synthèse transverse.

## 5. Axe C — Architecture et UX/UI

À traiter.

## 6. Axe D — Qualification, preuves et exploitation

À traiter.

## 7. Axe E — Historique de construction et rationalisation

À traiter.

## 8. Synthèse transverse et plan étape 4

À produire après les cinq axes : cartographie complète, qualifications, propriétaires uniques, reprises source→destination→section, variantes, contradictions, actualisations, historiques/retraits proposés, risques, arbitrages, critères d'acceptation et bilan de couverture. Gate Morris avant toute mutation des sources. Étape 5 de qualification distincte, puis intégration globale produit/doc/CI sous gates existants. Aucun lancement R6.
