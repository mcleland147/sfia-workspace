# SFIA Studio Next — Analyse sémantique du référentiel documentaire

**Version :** v0.1 — 2026-12-02. **Statut :** ANALYSE CANDIDATE / ÉTAPE 3 IN PROGRESS. **Autorité :** ChatGPT, qualification D0 et capitalisation D1 sur GO Morris du 02/12/2026. Aucune modification normative ni adoption.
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
| B | Conception fonctionnelle, CKI, contrats de capacités | À engager |
| C | Architecture, UX/UI, contrats transverses et code | À traiter |
| D | Couverture, qualification, preuves, exploitation, as-built utiles | À traiter |
| E | Historique de construction, rationalisation et variantes restantes | À traiter |
| Synthèse | Propriétaires, reprises source→destination, contradictions, arbitrages, acceptation étape 4 | À produire après A–E |

Les axes structurent un seul macro-lot et ne sont pas des gates/cycles autonomes. Les conclusions sont candidates et révisables par confrontation transverse. Couverture initiale : 30/522 actifs avec première disposition (5,75 %), non un taux de complétude des exigences ou de preuve. Aucune clôture de l'étape 3 avant plan unique et revue Morris.

## 3. Axe A — Fondations et sources d'autorité

### 3.1 Sources et portée

Analyse capitalisée depuis les lectures Git du chat de reprise et de l'axe A ; source produit figée d265611b. Chemins ci-dessous relatifs à Next et inchangés par le mapping, sauf mention. Les 27 actifs textuels ont fait l'objet d'une première qualification documentaire ; la lecture intégrale des 16 décisions, de la vision R1 et des politiques a été effectuée dans les passages précédents. La vérification du SEF et des autres sources a été ciblée sur les sections applicables ; ne pas extrapoler une lecture exhaustive de toutes les sections ni une reconstruction indépendante de chaque diff. Les trois PNG sont identifiés par leurs blobs, sans inspection visuelle. Code observé seulement pour métadonnées versioning ; autres contrats à confronter B–D. Les 70 corrections de destinations dans Roadmap et huit décisions sont contrôlées dans le bilan v1.2, pas une nouvelle réécriture.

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

À engager : propriétaires D1–D9, index R2, contrats additionnels, CKI et relations ; compléments issus des convergences ML4–ML5, continuité cognitive, allocation/WEB/FinOps selon frontières ; comparer variantes, préserver RG/PF/CKI/CA/T/Q et réserves, confronter comportements au code et preuves. L'autorité historique v3 est un point de confrontation A-02, pas une abrogation présumée.

## 5. Axe C — Architecture et UX/UI

À traiter.

## 6. Axe D — Qualification, preuves et exploitation

À traiter.

## 7. Axe E — Historique de construction et rationalisation

À traiter.

## 8. Synthèse transverse et plan étape 4

À produire après les cinq axes : cartographie complète, qualifications, propriétaires uniques, reprises source→destination→section, variantes, contradictions, actualisations, historiques/retraits proposés, risques, arbitrages, critères d'acceptation et bilan de couverture. Gate Morris avant toute mutation des sources. Étape 5 de qualification distincte, puis intégration globale produit/doc/CI sous gates existants. Aucun lancement R6.
